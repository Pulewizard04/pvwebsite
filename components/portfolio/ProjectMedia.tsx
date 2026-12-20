"use client";

import Image from "next/image";
import { useState } from "react";
import { defaultMediaPath, mediaPath } from "@/data/imagePaths";
import type { ProjectMedia as ProjectMediaType } from "@/types/portfolio";

type Props = { folder: string; media: ProjectMediaType; alt: string; className?: string; sizes: string; preload?: boolean; playVideo?: boolean };

export function mediaContainerClass(media: ProjectMediaType, variant: "cover" | "gallery" = "gallery") {
  if (variant === "cover" || media.role === "cover") return "relative aspect-video overflow-hidden";
  if (media.orientation === "portrait") return "relative aspect-[3/4] max-h-[72svh] overflow-hidden";
  if (media.orientation === "square") return "relative aspect-square overflow-hidden";
  return "relative aspect-[16/9] overflow-hidden";
}

export function mediaFitClass(media: ProjectMediaType) {
  return media.orientation === "portrait" && media.type !== "video" ? "object-contain object-center" : "object-cover object-center";
}

export default function ProjectMedia({ folder, media, alt, className, sizes, preload = false, playVideo = true }: Props) {
  const [failed, setFailed] = useState(false);
  if (!media.file) {
    return <div className={`grid place-items-center bg-[#134000] text-white ${className ?? ""}`} role="img" aria-label={`${alt}; project artwork not uploaded`}>
      <div className="px-6 text-center">
        <span className="mx-auto mb-4 block h-px w-10 bg-[#09D35F]" />
        <span className="text-[10px] font-semibold uppercase tracking-[.22em] text-white/65">Pule Visuals · Project archive</span>
      </div>
    </div>;
  }
  const src = mediaPath(folder, media);
  const fallback = defaultMediaPath(media.file);

  if (media.type === "video" && !failed) {
    return <video className={className} src={src} autoPlay={playVideo} muted loop playsInline preload="metadata" onError={() => setFailed(true)} aria-label={alt} />;
  }

  return <Image src={failed ? fallback : src} alt={alt} fill sizes={sizes} preload={preload} unoptimized onError={() => setFailed(true)} className={className} />;
}
