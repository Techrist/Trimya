"use client";

import { useEffect, useRef, useState } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import type { Map as MlMap, Marker } from "maplibre-gl";

export interface MapMarker {
  id: string;
  lat: number;
  lng: number;
  label?: string;
}

/**
 * Carte MapLibre + tuiles MapTiler. La clé (NEXT_PUBLIC_MAPTILER_KEY) est
 * publique par nature : on la restreint par domaine dans le tableau de bord
 * MapTiler. MapLibre est chargé à la demande (≈ 200 Ko) pour ne pas alourdir
 * le reste du site.
 *
 *  - `styleName` : "streets-v2" (plan) ou "hybrid" (satellite + noms de rues)
 *  - `pin`       : épingle déplaçable (choix de la position d'un salon)
 *  - `markers`   : salons affichés, cliquables
 */
export function MapView({
  styleName = "streets-v2",
  center,
  zoom = 12,
  markers = [],
  selectedId,
  onSelect,
  pin,
  onPinChange,
  className,
}: {
  styleName?: "streets-v2" | "hybrid";
  center: { lat: number; lng: number };
  zoom?: number;
  markers?: MapMarker[];
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  pin?: { lat: number; lng: number } | null;
  onPinChange?: (p: { lat: number; lng: number }) => void;
  className?: string;
}) {
  const key = process.env.NEXT_PUBLIC_MAPTILER_KEY;
  const box = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MlMap | null>(null);
  const libRef = useRef<typeof import("maplibre-gl") | null>(null);
  const markerRefs = useRef<Marker[]>([]);
  const pinRef = useRef<Marker | null>(null);
  const [ready, setReady] = useState(false);
  const onSelectRef = useRef(onSelect);
  const onPinRef = useRef(onPinChange);
  onSelectRef.current = onSelect;
  onPinRef.current = onPinChange;

  // Création de la carte (une seule fois).
  useEffect(() => {
    if (!key || !box.current) return;
    let cancelled = false;
    (async () => {
      const lib = await import("maplibre-gl");
      if (cancelled || !box.current) return;
      libRef.current = lib;
      // Le worker est servi comme fichier statique (copie de node_modules/maplibre-gl/dist) :
      // le groupé par Next n'est pas chargeable (il répond en HTML).
      lib.setWorkerUrl("/maplibre/maplibre-gl-worker.mjs");
      const map = new lib.Map({
        container: box.current,
        style: `https://api.maptiler.com/maps/${styleName}/style.json?key=${key}`,
        center: [center.lng, center.lat],
        zoom,
        attributionControl: { compact: true },
      });
      map.addControl(new lib.NavigationControl({ showCompass: false }), "top-right");
      // Cliquer sur la carte déplace l'épingle (mode choix de position).
      map.on("click", (e) => {
        if (!onPinRef.current) return;
        onPinRef.current({ lat: e.lngLat.lat, lng: e.lngLat.lng });
      });
      map.on("load", () => !cancelled && setReady(true));
      mapRef.current = map;
    })();
    return () => {
      cancelled = true;
      markerRefs.current.forEach((m) => m.remove());
      pinRef.current?.remove();
      mapRef.current?.remove();
      mapRef.current = null;
      setReady(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, styleName]);

  // Recentrage quand le centre change.
  useEffect(() => {
    mapRef.current?.easeTo({ center: [center.lng, center.lat], zoom, duration: 600 });
  }, [center.lat, center.lng, zoom]);

  // Salons.
  useEffect(() => {
    const map = mapRef.current;
    const lib = libRef.current;
    if (!ready || !map || !lib) return;
    markerRefs.current.forEach((m) => m.remove());
    markerRefs.current = markers.map((m) => {
      const el = document.createElement("button");
      el.type = "button";
      el.setAttribute("aria-label", m.label ?? "Salon");
      const on = m.id === selectedId;
      el.style.cssText =
        `width:${on ? 34 : 26}px;height:${on ? 34 : 26}px;border-radius:50%;` +
        `background:${on ? "#1a1817" : "#ff5722"};border:3px solid #fff;` +
        "box-shadow:0 2px 8px rgba(0,0,0,.35);cursor:pointer;padding:0;";
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        onSelectRef.current?.(m.id);
      });
      return new lib.Marker({ element: el }).setLngLat([m.lng, m.lat]).addTo(map);
    });
  }, [ready, markers, selectedId]);

  // Épingle déplaçable.
  useEffect(() => {
    const map = mapRef.current;
    const lib = libRef.current;
    if (!ready || !map || !lib) return;
    if (!pin) {
      pinRef.current?.remove();
      pinRef.current = null;
      return;
    }
    if (!pinRef.current) {
      const marker = new lib.Marker({ color: "#ff5722", draggable: true })
        .setLngLat([pin.lng, pin.lat])
        .addTo(map);
      marker.on("dragend", () => {
        const p = marker.getLngLat();
        onPinRef.current?.({ lat: p.lat, lng: p.lng });
      });
      pinRef.current = marker;
    } else {
      pinRef.current.setLngLat([pin.lng, pin.lat]);
    }
  }, [ready, pin]);

  if (!key) {
    return (
      <div className={`flex items-center justify-center bg-surface-elevated p-6 text-center text-sm text-text-muted ${className ?? ""}`}>
        Carte indisponible : clé MapTiler non configurée.
      </div>
    );
  }
  return <div ref={box} className={className} />;
}
