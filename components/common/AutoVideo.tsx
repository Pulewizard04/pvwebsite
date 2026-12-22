"use client";

import { useEffect, useRef } from "react";

/**
 * Muted, looping video that only downloads and plays while it is on screen.
 * Keeps heavy reels from loading until a visitor actually reaches them.
 */
export default function AutoVideo({ src, className = "" }: { src: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (video.preload === "none") video.preload = "metadata";
        if (!reduceMotion) void video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    }, { threshold: 0.2 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return <video ref={ref} src={src} muted loop playsInline preload="none" aria-hidden="true" className={className} />;
}
