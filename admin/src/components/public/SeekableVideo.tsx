"use client";

import { useEffect, useRef } from "react";

/**
 * Lecteur vidéo qui démarre au moment demandé par `?t=<secondes>` dans
 * l'adresse. Les moments clés (Clip) du JSON-LD pointent vers ces adresses :
 * Google exige qu'elles ouvrent bien la vidéo au bon endroit.
 */
export function SeekableVideo(props: React.VideoHTMLAttributes<HTMLVideoElement>) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    const t = Number(new URLSearchParams(window.location.search).get("t"));
    if (!video || !Number.isFinite(t) || t <= 0) return;
    const seek = () => {
      video.currentTime = t;
      video.scrollIntoView({ block: "center" });
    };
    if (video.readyState >= 1) seek();
    else video.addEventListener("loadedmetadata", seek, { once: true });
  }, []);

  return <video ref={ref} {...props} />;
}
