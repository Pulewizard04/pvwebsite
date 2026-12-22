"use client";

import Image from "next/image";
import { useState } from "react";
import { mediaPath } from "@/data/imagePaths";
import type { ProjectMedia as ProjectMediaType } from "@/types/portfolio";

type Props = { folder: string; media: ProjectMediaType; alt: string; className?: string; sizes: string; preload?: boolean; playVideo?: boolean };

const videoPositions = new Map<string, number>();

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
  if (failed) return <div className={`bg-[#134000] ${className ?? ""}`} role="img" aria-label={`${alt}; solid color media placeholder`} />;
  if (!media.file) {
    return <div className={`bg-[#134000] ${className ?? ""}`} role="img" aria-label={`${alt}; solid color cover`} />;
  }
  const src = mediaPath(folder, media);

  if (media.type === "video" && !failed) {
    return <video className={className} src={src} autoPlay={playVideo} muted loop playsInline preload="metadata" onLoadedMetadata={(event) => { const position = videoPositions.get(src); if (position !== undefined && Number.isFinite(position)) event.currentTarget.currentTime = position; if (playVideo) void event.currentTarget.play().catch(() => undefined); }} onTimeUpdate={(event) => videoPositions.set(src, event.currentTarget.currentTime)} onError={() => setFailed(true)} aria-label={alt} />;
  }

  return <Image src={src} alt={alt} fill sizes={sizes} preload={preload} unoptimized onError={() => setFailed(true)} className={className} />;
}
