import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import destinations from '../data/destinations.json';
import destinationsHi from '../data/destinations_hi.json';
import culture from '../data/culture.json';
import districtsData from '../data/districts.json';
import foodData from '../data/food.json';
import examsData from '../data/exams.json';
import factsData from '../data/facts.json';
import schemesData from '../data/schemes.json';
import collectionsData from '../data/collections.json';

export const GET: APIRoute = async () => {
  const guides = await getCollection('guides');

  const items = [
    ...examsData.exams.map((e) => ({
      cat: 'exam',
      type: 'EXAM',
      typeHi: 'परीक्षा',
      title: e.shortName,
      titleHi: e.nameHi.split('(')[0].trim(),
      sub: `${e.board} · ${e.statusLabel}`,
      subHi: `${e.boardHi} · ${e.statusLabelHi}`,
      href: `/exams/${e.slug}`,
      keywords: `${e.shortName} ${e.name} ${e.nameHi} ${e.board} ${e.boardHi} ${e.level} exam vacancy syllabus admit card result jpsc jssc jac jtet jceceb`,
    })),
    ...schemesData.schemes.map((s) => ({
      cat: 'scheme',
      type: 'SCHEME',
      typeHi: 'योजना',
      title: s.name,
      titleHi: s.nameHi,
      sub: `${s.category} · ${s.badge}`,
      subHi: `${s.categoryHi} · ${s.badgeHi}`,
      href: `/schemes#${s.slug}`,
      keywords: `${s.name} ${s.nameHi} ${s.category} ${s.categoryHi} yojana scheme scholarship policy subsidy`,
    })),
    ...destinations.map((d) => {
      const hiDest = (destinationsHi as Record<string, any>)[d.slug] || {};
      return {
        cat: 'place',
        type: 'PLACE',
        typeHi: 'पर्यटन',
        title: d.name,
        titleHi: hiDest.name || d.name,
        sub: `${d.district} · ${d.tagline}`,
        subHi: `${hiDest.district || d.district} · ${hiDest.tagline || d.tagline}`,
        href: `/destinations/${d.slug}`,
        image: d.image,
        keywords: `${d.name} ${hiDest.name || ''} ${d.district} ${hiDest.district || ''} ${d.category} ${d.tagline} ${hiDest.tagline || ''} waterfall hill wildlife temple`,
      };
    }),
    ...districtsData.districts.map((d) => ({
      cat: 'district',
      type: 'DISTRICT',
      typeHi: 'जिला',
      title: `${d.name} District`,
      titleHi: `${d.nameHi || d.name} जिला`,
      sub: `${d.divisionName} · HQ: ${d.hq}`,
      subHi: `${d.divisionNameHi || d.divisionName} · मुख्यालय: ${d.hq}`,
      href: `/districts/${d.slug}`,
      image: d.heroImage,
      keywords: `${d.name} ${d.nameHi || ''} ${d.divisionName} ${d.divisionNameHi || ''} ${d.hq} district jila census population`,
    })),
    ...foodData.dishes.map((dish) => ({
      cat: 'food',
      type: 'FOOD',
      typeHi: 'खान-पान',
      title: dish.name,
      titleHi: dish.nameHi || dish.name,
      sub: `${dish.tag} · ${dish.priceRange}`,
      subHi: `${dish.tagHi || dish.tag} · ${dish.priceRange}`,
      href: '/food',
      image: dish.image,
      keywords: `${dish.name} ${dish.nameHi || ''} ${dish.tag} ${dish.bestWhere || ''} food dish cuisine stall khana`,
    })),
    ...foodData.eateries.map((ea: any) => ({
      cat: 'food',
      type: 'EATERY',
      typeHi: 'भोजनालय',
      title: ea.name,
      titleHi: ea.nameHi || ea.name,
      sub: `${ea.area} · ${ea.speciality || ea.type}`,
      subHi: `${ea.areaHi || ea.area} · ${ea.specialityHi || ea.speciality || ea.type}`,
      href: `/food?district=${ea.district}#eateries`,
      keywords: `${ea.name} ${ea.nameHi || ''} ${ea.area} ${ea.district} ${ea.speciality || ''} restaurant hotel stall dhaba cafe`,
    })),
    ...culture.festivals.map((f: any) => ({
      cat: 'culture',
      type: 'FESTIVAL',
      typeHi: 'पर्व',
      title: f.name,
      titleHi: f.nameHi || f.name,
      sub: `${f.season} · Festival`,
      subHi: `${f.seasonHi || f.season} · पर्व`,
      href: '/culture',
      image: f.image,
      keywords: `${f.name} ${f.nameHi || ''} ${f.season} festival parv tyohar culture`,
    })),
    ...culture.artforms.map((a: any) => ({
      cat: 'culture',
      type: 'ART',
      typeHi: 'कला',
      title: a.name,
      titleHi: a.nameHi || a.name,
      sub: a.recognition || 'Tribal Art & Craft',
      subHi: a.recognitionHi || a.recognition || 'जनजातीय कला व शिल्प',
      href: '/culture',
      image: a.image,
      keywords: `${a.name} ${a.nameHi || ''} ${a.recognition || ''} art craft dance painting mural sohrai chhau dokra`,
    })),
    ...factsData.stateSymbols.map((sym: any) => ({
      cat: 'facts',
      type: 'SYMBOL',
      typeHi: 'प्रतीक',
      title: `${sym.name} (${sym.type})`,
      titleHi: `${sym.nameHi || sym.name} (${sym.typeHi || sym.type})`,
      sub: sym.latin || sym.fact,
      subHi: sym.factHi || sym.fact,
      href: '/facts#symbols',
      image: sym.image,
      keywords: `${sym.name} ${sym.nameHi || ''} ${sym.type} ${sym.typeHi || ''} state symbol prateek gk`,
    })),
    ...factsData.legends.map((l) => ({
      cat: 'facts',
      type: 'LEGEND',
      typeHi: 'महापुरुष',
      title: l.name,
      titleHi: l.nameHi,
      sub: l.tag,
      subHi: l.tagHi,
      href: '/facts#legends',
      keywords: `${l.name} ${l.nameHi} ${l.tag} legend hero freedom fighter history gk facts`,
    })),
    ...collectionsData.collections.map((c) => ({
      cat: 'guide',
      type: 'COLLECTION',
      typeHi: 'ट्रिप गाइड',
      title: c.title,
      titleHi: c.titleHi,
      sub: `${c.tag} · ${c.bestWindow}`,
      subHi: `${c.tagHi} · ${c.bestWindowHi}`,
      href: `/collections/${c.slug}`,
      image: c.heroImage,
      keywords: `${c.title} ${c.titleHi} ${c.tag} couple ranchi ramgarh jamshedpur 1 day winter best now`,
    })),
    ...guides.map((g) => ({
      cat: 'guide',
      type: 'GUIDE',
      typeHi: 'यात्रा गाइड',
      title: g.data.title,
      titleHi: g.data.title,
      sub: g.data.duration || g.data.description,
      subHi: g.data.duration || g.data.description,
      href: `/guides/${g.slug}`,
      image: g.data.coverImage,
      keywords: `${g.data.title} ${g.data.description} guide itinerary route loop`,
    })),
  ];

  return new Response(JSON.stringify(items), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
