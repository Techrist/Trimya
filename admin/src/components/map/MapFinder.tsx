"use client";

import { useCallback, useMemo, useState } from "react";
import { MapView } from "./MapView";

interface Salon {
  id: string;
  name: string;
  address: string;
  city: string;
  lat: number;
  lng: number;
  distanceKm: number;
  rating: number | null;
  ratingCount: number;
  sponsored: boolean;
  offers: string[];
}
interface Place {
  label: string;
  lat: number;
  lng: number;
}

const T = {
  fr: {
    placeholder: "Ville, quartier ou code postal",
    search: "Rechercher",
    nearMe: "Autour de moi",
    locating: "Localisation…",
    denied: "Localisation refusée. Tape une ville ou un code postal.",
    unsupported: "Ton navigateur ne permet pas la localisation. Tape une ville.",
    notFound: "Lieu introuvable. Essaie une autre orthographe.",
    error: "Une erreur est survenue. Réessaie dans un instant.",
    mapsOff: "La carte n'est pas encore disponible.",
    results: (n: number) => (n === 0 ? "Aucun salon dans cette zone" : `${n} salon${n > 1 ? "s" : ""} près de toi`),
    empty: "Aucun salon Trimya dans cette zone pour le moment. Élargis ta recherche.",
    start: "Cherche une ville ou utilise « Autour de moi » pour voir les salons Trimya.",
    sponsored: "Sponsorisé",
    noRating: "Pas encore d'avis",
    reviews: (n: number) => `${n} avis`,
    route: "Itinéraire",
    choose: "Choisir ce salon",
    offer: "Offre",
    waze: "Waze",
    km: "km",
    privacy: "Ta position sert uniquement à chercher les salons proches : elle n'est jamais enregistrée.",
  },
  en: {
    placeholder: "City, neighbourhood or postcode",
    search: "Search",
    nearMe: "Near me",
    locating: "Locating…",
    denied: "Location denied. Type a city or a postcode.",
    unsupported: "Your browser can't locate you. Type a city.",
    notFound: "Place not found. Try another spelling.",
    error: "Something went wrong. Try again in a moment.",
    mapsOff: "The map is not available yet.",
    results: (n: number) => (n === 0 ? "No salon in this area" : `${n} salon${n > 1 ? "s" : ""} near you`),
    empty: "No Trimya salon in this area yet. Widen your search.",
    start: "Search a city or use “Near me” to see Trimya salons.",
    sponsored: "Sponsored",
    noRating: "No reviews yet",
    reviews: (n: number) => `${n} review${n > 1 ? "s" : ""}`,
    route: "Directions",
    choose: "Choose this salon",
    offer: "Offer",
    waze: "Waze",
    km: "km",
    privacy: "Your position is only used to find nearby salons: it is never stored.",
  },
} as const;

const DEFAULT_CENTER = { lat: 4.05, lng: 9.7 };

export function MapFinder({ locale }: { locale: "fr" | "en" }) {
  const t = T[locale];
  const [query, setQuery] = useState("");
  const [center, setCenter] = useState<{ lat: number; lng: number } | null>(null);
  const [salons, setSalons] = useState<Salon[] | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  const load = useCallback(
    async (p: { lat: number; lng: number }) => {
      setCenter(p);
      try {
        const res = await fetch(`/api/salons/nearby?lat=${p.lat}&lng=${p.lng}&r=30`);
        if (!res.ok) throw new Error(String(res.status));
        const data = (await res.json()) as { salons: Salon[] };
        setSalons(data.salons);
        setSelected(null);
        setMsg("");
      } catch {
        setMsg(t.error);
      }
    },
    [t.error],
  );

  const search = async (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim().length < 2) return;
    setBusy(true);
    setMsg("");
    try {
      const res = await fetch(`/api/geocode?q=${encodeURIComponent(query.trim())}&lang=${locale}`);
      if (res.status === 503) {
        setMsg(t.mapsOff);
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { places: Place[] };
      const first = data.places[0];
      if (!first) {
        setMsg(t.notFound);
        return;
      }
      await load({ lat: first.lat, lng: first.lng });
    } catch {
      setMsg(t.error);
    } finally {
      setBusy(false);
    }
  };

  // La position n'est demandée qu'au clic, utilisée une fois, jamais envoyée
  // autrement que comme paramètres de recherche, jamais stockée.
  const nearMe = () => {
    if (!("geolocation" in navigator)) {
      setMsg(t.unsupported);
      return;
    }
    setBusy(true);
    setMsg(t.locating);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        await load({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setBusy(false);
      },
      () => {
        setMsg(t.denied);
        setBusy(false);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 },
    );
  };

  const markers = useMemo(
    () => (salons ?? []).map((s) => ({ id: s.id, lat: s.lat, lng: s.lng, label: s.name })),
    [salons],
  );

  const input =
    "h-12 w-full rounded-full border border-border bg-surface px-5 text-base outline-none focus:border-ink";
  const btn =
    "inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-semibold transition disabled:opacity-60";

  return (
    <div>
      <form onSubmit={search} className="flex flex-col gap-3 sm:flex-row">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.placeholder}
          aria-label={t.placeholder}
          className={input}
        />
        <button type="submit" disabled={busy} className={`${btn} bg-primary text-ink hover:bg-primary-dark`}>
          {t.search}
        </button>
        <button type="button" onClick={nearMe} disabled={busy} className={`${btn} border border-ink text-ink hover:bg-ink hover:text-on-ink`}>
          {t.nearMe}
        </button>
      </form>
      <p className="mt-3 text-xs text-text-dim">{t.privacy}</p>
      {msg ? (
        <p role="status" className="mt-3 text-sm text-primary-ink">
          {msg}
        </p>
      ) : null}

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,380px)_1fr]">
        <div className="order-2 lg:order-1">
          <h2 className="mb-4 text-lg font-bold">{salons ? t.results(salons.length) : t.start}</h2>
          {salons && salons.length === 0 ? <p className="text-text-muted">{t.empty}</p> : null}
          <ul className="flex max-h-[560px] flex-col gap-3 overflow-y-auto pr-1">
            {(salons ?? []).map((s) => (
              <li
                key={s.id}
                className={`rounded-2xl border bg-surface p-4 transition ${
                  selected === s.id ? "border-ink" : "border-border"
                }`}
              >
                <button type="button" onClick={() => setSelected(s.id)} className="block w-full text-left">
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-semibold">{s.name}</span>
                    <span className="shrink-0 text-sm text-text-muted">
                      {s.distanceKm} {t.km}
                    </span>
                  </div>
                  <div className="mt-1 text-sm text-text-muted">{s.address || s.city}</div>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                    {s.rating !== null ? (
                      <span className="font-semibold">
                        ★ {s.rating.toFixed(1)}{" "}
                        <span className="font-normal text-text-muted">({t.reviews(s.ratingCount)})</span>
                      </span>
                    ) : (
                      <span className="text-text-dim">{t.noRating}</span>
                    )}
                    {s.offers.map((o) => (
                      <span key={o} className="rounded-full bg-primary-wash px-2 py-0.5 text-xs font-semibold text-primary-ink">
                        {t.offer} · {o}
                      </span>
                    ))}
                    {s.sponsored ? (
                      <span className="rounded-full bg-sun px-2 py-0.5 text-xs font-semibold text-ink">{t.sponsored}</span>
                    ) : null}
                  </div>
                </button>
                <div className="mt-3 flex flex-wrap gap-2 text-sm font-semibold">
                  <a
                    className="rounded-full bg-primary px-4 py-2 text-ink"
                    href={`https://app.trimya.app/?salon=${encodeURIComponent(s.id)}`}
                  >
                    {t.choose}
                  </a>
                  <a
                    className="rounded-full bg-ink px-4 py-2 text-on-ink"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={`https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}`}
                  >
                    {t.route}
                  </a>
                  <a
                    className="rounded-full border border-border px-4 py-2"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={`https://waze.com/ul?ll=${s.lat},${s.lng}&navigate=yes`}
                  >
                    {t.waze}
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="order-1 overflow-hidden rounded-3xl border border-border lg:order-2">
          <MapView
            center={center ?? DEFAULT_CENTER}
            zoom={center ? 12 : 5}
            markers={markers}
            selectedId={selected}
            onSelect={setSelected}
            className="h-[360px] w-full lg:h-[560px]"
          />
        </div>
      </div>
    </div>
  );
}
