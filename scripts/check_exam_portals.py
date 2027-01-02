#!/usr/bin/env python3
"""
Jharohar Weekly Official Exam Portal & Live Site Monitor
--------------------------------------------------------
Zero paid APIs, stdlib only. Checks:
  1. Every official portal & PDF URL referenced in src/data/exams.json
  2. Upcoming (<= 7 days) or expired deadlineIso dates (Asia/Kolkata IST)
  3. Live jharohar.pages.dev health & Google Search Console verification file

Outputs:
  - monitor-report.md  (written to stdout and --report path)
  - monitor-status.json (summary flags for GitHub Actions issue updater)
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import ssl
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EXAMS_PATH = ROOT / "src" / "data" / "exams.json"

IST = dt.timezone(dt.timedelta(hours=5, minutes=30))
USER_AGENT = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36 JharoharMonitor/1.0"
)

# Hosts known to block cloud/datacenter IPs or return slow socket closes
KNOWN_CLOUD_QUIRKS = {
    "jssc.jharkhand.gov.in": "Often blocks cloud/CI IPs — verify manually in an Indian browser.",
    "jceceb.jharkhand.gov.in": "Can be slow to close TLS sockets from cloud IPs.",
}

LIVE_CHECKS = [
    ("Home", "https://jharohar.pages.dev/", None),
    ("Exams Hub", "https://jharohar.pages.dev/exams/", None),
    ("Sitemap Index", "https://jharohar.pages.dev/sitemap-index.xml", None),
    ("Robots", "https://jharohar.pages.dev/robots.txt", None),
    (
        "GSC Verification",
        "https://jharohar.pages.dev/google480eeef8ccba468e.html",
        "google-site-verification: google480eeef8ccba468e.html",
    ),
]


def probe_url(url: str, timeout: int = 18, expected_substr: str | None = None) -> dict:
    host = urllib.parse.urlparse(url).netloc.lower()
    ctx = ssl.create_default_context()
    headers = {"User-Agent": USER_AGENT, "Accept": "text/html,application/pdf,*/*;q=0.8"}

    # Try lightweight GET with small read (some .gov.in servers reject HEAD)
    req = urllib.request.Request(url, headers=headers, method="GET")
    try:
        with urllib.request.urlopen(req, timeout=timeout, context=ctx) as resp:
            status = resp.status
            body = resp.read(2048).decode("utf-8", errors="ignore")
            ok = 200 <= status < 400
            if expected_substr and expected_substr not in body:
                return {
                    "url": url,
                    "status": str(status),
                    "level": "FAIL",
                    "note": f"Expected token missing ({expected_substr})",
                }
            return {
                "url": url,
                "status": str(status),
                "level": "OK" if ok else "WARN",
                "note": resp.headers.get("Content-Type", "").split(";")[0].strip(),
            }
    except urllib.error.HTTPError as e:
        lvl = "WARN" if (host in KNOWN_CLOUD_QUIRKS or e.code in (403, 429, 503)) else "FAIL"
        note = KNOWN_CLOUD_QUIRKS.get(host, f"HTTP {e.code} {e.reason}")
        return {"url": url, "status": f"HTTP {e.code}", "level": lvl, "note": note}
    except Exception as e:
        err = str(e)
        if host in KNOWN_CLOUD_QUIRKS:
            return {
                "url": url,
                "status": "WARN",
                "level": "WARN",
                "note": KNOWN_CLOUD_QUIRKS[host],
            }
        return {
            "url": url,
            "status": "ERR",
            "level": "WARN",
            "note": f"{type(e).__name__}: {err[:90]}",
        }


def collect_exam_urls(exams_data: dict) -> list[tuple[str, str]]:
    seen: set[str] = set()
    items: list[tuple[str, str]] = []

    for p in exams_data.get("officialPortals", []):
        u = p.get("url", "").strip()
        if u and u not in seen:
            seen.add(u)
            items.append((p.get("name", u), u))

    for ex in exams_data.get("exams", []):
        u = (ex.get("officialUrl") or "").strip()
        if u and u not in seen:
            seen.add(u)
            items.append((f"{ex.get('shortName', ex['slug'])} Official", u))
        advt = ex.get("advtRef") or {}
        au = (advt.get("url") or "").strip()
        if au and au not in seen:
            seen.add(au)
            items.append((f"{ex.get('shortName', ex['slug'])} — {advt.get('label', 'Advt')}", au))
        for doc in ex.get("documents", []):
            du = (doc.get("url") or "").strip()
            if du and du not in seen:
                seen.add(du)
                items.append((f"{ex.get('shortName', ex['slug'])} — {doc.get('label', 'Doc')}", du))

    return items


def check_deadlines(exams_data: dict, today_ist: dt.date) -> tuple[list[str], list[str], list[str]]:
    expired, soon, active = [], [], []
    for ex in exams_data.get("exams", []):
        iso = ex.get("deadlineIso")
        if not iso:
            continue
        try:
            due = dt.date.fromisoformat(iso)
        except ValueError:
            continue
        days = (due - today_ist).days
        label = f"**{ex.get('shortName', ex['slug'])}** (`{ex['slug']}`) — deadline `{iso}`"
        if days < 0:
            expired.append(f"{label} (**{abs(days)}d ago** — update status from `{ex.get('status')}`!)")
        elif days <= 7:
            soon.append(f"{label} (**{days}d left** — closing soon!)")
        else:
            active.append(f"{label} ({days}d remaining)")
    return expired, soon, active


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--report", default="monitor-report.md")
    parser.add_argument("--status-json", default="monitor-status.json")
    parser.add_argument("--timeout", type=int, default=16)
    args = parser.parse_args()

    now_ist = dt.datetime.now(IST)
    today_ist = now_ist.date()

    with EXAMS_PATH.open("r", encoding="utf-8") as f:
        exams_data = json.load(f)

    expired, soon, active_dl = check_deadlines(exams_data, today_ist)
    exam_urls = collect_exam_urls(exams_data)

    live_results = []
    for name, url, substr in LIVE_CHECKS:
        r = probe_url(url, timeout=args.timeout, expected_substr=substr)
        r["label"] = name
        live_results.append(r)

    portal_results = []
    for label, url in exam_urls:
        r = probe_url(url, timeout=args.timeout)
        r["label"] = label
        portal_results.append(r)

    ok_count = sum(1 for r in portal_results if r["level"] == "OK")
    warn_count = sum(1 for r in portal_results if r["level"] == "WARN")
    fail_count = sum(1 for r in portal_results if r["level"] == "FAIL")
    live_fail = sum(1 for r in live_results if r["level"] != "OK")

    has_alerts = bool(expired or soon or fail_count or live_fail)

    lines = [
        f"## Jharohar Weekly Exam Monitor — {today_ist.isoformat()} (IST)",
        "",
        f"- **Checked at:** `{now_ist.strftime('%Y-%m-%d %H:%M IST')}`",
        f"- **exams.json `lastChecked`:** `{exams_data.get('lastChecked', 'unknown')}`",
        f"- **Live site checks:** `{len(live_results) - live_fail}/{len(live_results)}` OK",
        f"- **Official portals & PDFs:** `{ok_count}` OK · `{warn_count}` WARN (slow/cloud-IP) · `{fail_count}` FAIL",
        "",
    ]

    if expired:
        lines += ["### Expired Deadlines (Action Needed)", *[f"- [ ] {x}" for x in expired], ""]
    if soon:
        lines += ["### Deadlines Closing Within 7 Days", *[f"- [ ] {x}" for x in soon], ""]
    if active_dl:
        lines += ["### Active Future Deadlines", *[f"- {x}" for x in active_dl], ""]

    lines += [
        "### Live Site Health (`jharohar.pages.dev`)",
        "",
        "| Check | Status | Level | Note |",
        "|---|---|---|---|",
    ]
    for r in live_results:
        lines.append(f"| {r['label']} | `{r['status']}` | **{r['level']}** | {r['note']} |")

    lines += [
        "",
        "### Official Exam Portals & PDFs",
        "",
        "| Label | Status | Level | Note |",
        "|---|---|---|---|",
    ]
    for r in portal_results:
        note = r["note"].replace("|", "/")
        label = r["label"].replace("|", "/")
        lines.append(f"| [{label}]({r['url']}) | `{r['status']}` | **{r['level']}** | {note} |")

    lines += [
        "",
        "---",
        "_Automated by `.github/workflows/weekly-exam-check.yml` (100% free, zero paid APIs)._",
    ]

    report_md = "\n".join(lines) + "\n"
    Path(args.report).write_text(report_md, encoding="utf-8")

    status = {
        "date": today_ist.isoformat(),
        "has_alerts": has_alerts,
        "expired_count": len(expired),
        "soon_count": len(soon),
        "portal_ok": ok_count,
        "portal_warn": warn_count,
        "portal_fail": fail_count,
        "live_fail": live_fail,
    }
    Path(args.status_json).write_text(json.dumps(status, indent=2), encoding="utf-8")

    print(report_md)
    return 0


if __name__ == "__main__":
    sys.exit(main())
