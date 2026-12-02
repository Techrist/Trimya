import { auth } from './firebase';

/** Backend (Vercel) qui héberge `/api/geocode` et `/api/salons/location`. */
export const ADMIN_API_URL =
  process.env.EXPO_PUBLIC_ADMIN_API_URL || 'https://admin.trimya.app';

export interface GeoPlace {
  label: string;
  lat: number;
  lng: number;
  city: string;
  postalCode: string;
  country: string;
}

/** Adresse -> lieux possibles. Renvoie null si la recherche est indisponible. */
export async function geocodeAddress(
  q: string,
  lang: 'fr' | 'en',
): Promise<GeoPlace[] | null> {
  try {
    const res = await fetch(
      `${ADMIN_API_URL}/api/geocode?q=${encodeURIComponent(q)}&lang=${lang}`,
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { places: GeoPlace[] };
    return data.places;
  } catch {
    return null;
  }
}

export async function saveSalonLocation(p: {
  salonId: string;
  lat: number;
  lng: number;
  address: string;
  city?: string;
  postalCode?: string;
  country?: string;
  publicListing?: boolean;
}): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('not_authenticated');
  const res = await fetch(`${ADMIN_API_URL}/api/salons/location`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${await user.getIdToken()}`,
    },
    body: JSON.stringify(p),
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(data.error || `http_${res.status}`);
  }
}

/** E-mail de contact du salon (vide = suppression). */
export async function saveSalonContactEmail(
  salonId: string,
  email: string,
): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('not_authenticated');
  const res = await fetch(`${ADMIN_API_URL}/api/salons/contact`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${await user.getIdToken()}`,
    },
    body: JSON.stringify({ salonId, email }),
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(data.error || `http_${res.status}`);
  }
}
