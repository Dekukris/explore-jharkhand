/**
 * Pure geographic helper utilities using the Haversine formula.
 * Always reports straight-line (great-circle) distances clearly so users
 * never confuse them with road distances.
 */

export function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth mean radius in km
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

export function getNearbyDestinations(target, allDestinations, limit = 3) {
  return allDestinations
    .filter((d) => d.slug !== target.slug)
    .map((d) => ({
      ...d,
      straightLineKm: haversineKm(
        target.coordinates.lat,
        target.coordinates.lng,
        d.coordinates.lat,
        d.coordinates.lng
      ),
    }))
    .sort((a, b) => a.straightLineKm - b.straightLineKm)
    .slice(0, limit);
}

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCoords(lat, lng) {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lngDir = lng >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(4)}° ${latDir}, ${Math.abs(lng).toFixed(4)}° ${lngDir}`;
}

/**
 * Keyless official Google Maps turn-by-turn directions link.
 * Omitting `origin` automatically routes from the traveler's live GPS location.
 */
export function getGoogleMapsDirectionsUrl(lat, lng, travelMode = 'driving') {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=${travelMode}`;
}

export function getGoogleMapsPlaceUrl(lat, lng) {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}

