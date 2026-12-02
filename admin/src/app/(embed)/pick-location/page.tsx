"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MapView } from "@/components/map/MapView";

/**
 * Choix précis de la position d'un salon (vue satellite, épingle à déplacer).
 * Affichée dans un cadre par l'application Trimya Pro ; la position est
 * renvoyée à l'application par postMessage. Ne contient aucune donnée privée.
 */
function Picker() {
  const sp = useSearchParams();
  const lat = Number(sp.get("lat"));
  const lng = Number(sp.get("lng"));
  const ok = Number.isFinite(lat) && Number.isFinite(lng) && !(lat === 0 && lng === 0);
  const [pin, setPin] = useState<{ lat: number; lng: number } | null>(ok ? { lat, lng } : null);
  const center = pin ?? { lat: 4.05, lng: 9.7 };

  const send = useCallback((p: { lat: number; lng: number }) => {
    window.parent?.postMessage({ type: "trimya:location", lat: p.lat, lng: p.lng }, "*");
  }, []);

  useEffect(() => {
    if (pin) send(pin);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <MapView
      styleName="hybrid"
      center={center}
      zoom={ok ? 18 : 5}
      pin={pin}
      onPinChange={(p) => {
        setPin(p);
        send(p);
      }}
      className="h-screen w-screen"
    />
  );
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Picker />
    </Suspense>
  );
}
