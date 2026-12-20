"use client";

import { useEffect, useState } from "react";

export default function HeroVideoBackground({ video }: { video: 1 | 2 | 3 | 4 }) {
  const [reduceMotion, setReduceMotion] = useState(true);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  return (
    <>
      <video aria-hidden="true" autoPlay={!reduceMotion} muted loop playsInline preload="metadata" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40">
        <source src={`/page-media/hero/video_${video}.mp4`} type="video/mp4" />
      </video>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(5,8,6,.88)_0%,rgba(5,8,6,.55)_48%,rgba(5,8,6,.28)_100%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,#050806_0%,transparent_28%,rgba(5,8,6,.08)_75%,rgba(5,8,6,.45)_100%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#09D35F]/[.08] mix-blend-screen" />
    </>
  );
}
