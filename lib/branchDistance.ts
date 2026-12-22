export interface BranchCoords {
  id: string;
  lat: number;
  lng: number;
}

// Replace these placeholder coordinates with the exact Google Maps pins for each branch
export const BRANCH_COORDS: Record<string, { lat: number; lng: number }> = {
  "ho-kesavan-nagar": { lat: 10.805, lng: 78.685 },
  "bo-ukt-malai": { lat: 10.779, lng: 78.698 },
  "bo-thillai-nagar": { lat: 10.824, lng: 78.684 },
};

/** Haversine formula: returns distance in kilometers rounded to 1 decimal */
export function getDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth radius in km
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

export function findNearestBranch(userLat: number, userLng: number) {
  const entries = Object.entries(BRANCH_COORDS).map(([id, coords]) => ({
    id,
    distanceKm: getDistanceKm(userLat, userLng, coords.lat, coords.lng),
  }));

  entries.sort((a, b) => a.distanceKm - b.distanceKm);
  return {
    nearest: entries[0],
    all: entries,
  };
}

export async function geocodeLocation(
  query: string
): Promise<{ lat: number; lng: number; displayName: string } | null> {
  const trimmed = query.trim();
  if (!trimmed) return null;

  // Bias search to Tiruchirappalli / Trichy so local areas resolve accurately
  const q = /trichy|tiruchirappalli/i.test(trimmed)
    ? trimmed
    : `${trimmed}, Tiruchirappalli, Tamil Nadu, India`;

  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=in&q=${encodeURIComponent(
    q
  )}`;

  const res = await fetch(url, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) return null;

  const results = await res.json();
  if (!Array.isArray(results) || results.length === 0) return null;

  return {
    lat: parseFloat(results[0].lat),
    lng: parseFloat(results[0].lon),
    displayName: results[0].display_name,
  };
}

export interface LocationSuggestion {
  lat: number;
  lng: number;
  displayName: string;
}

export interface LocationSuggestion {
  lat: number;
  lng: number;
  displayName: string;
}

export async function searchLocationSuggestions(
  query: string
): Promise<LocationSuggestion[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  // Restrict to Tamil Nadu bounding box + bias toward Trichy center
  const tnBbox = "76.23,8.07,80.35,13.56";
  const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(
    trimmed
  )}&lat=10.7905&lon=78.7047&bbox=${tnBbox}&limit=10&lang=en`;

  const res = await fetch(url, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) return [];

  const data = await res.json();
  const features = Array.isArray(data?.features) ? data.features : [];

  return features
    .filter((f: { properties?: { state?: string } }) => {
      const state = (f.properties?.state || "").toLowerCase();
      return state === "tamil nadu" || state === "tn";
    })
    .slice(0, 6)
    .map(
      (f: {
        geometry: { coordinates: [number, number] };
        properties: {
          name?: string;
          street?: string;
          district?: string;
          city?: string;
          state?: string;
        };
      }) => {
        const p = f.properties || {};
        const parts = [p.name, p.street, p.district, p.city, p.state].filter(Boolean);
        const uniqueParts = parts.filter((v, i, arr) => arr.indexOf(v) === i);
        return {
          lng: f.geometry.coordinates[0],
          lat: f.geometry.coordinates[1],
          displayName: uniqueParts.join(", "),
        };
      }
    );
}
