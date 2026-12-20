"use client";

import Image, { type ImageProps } from "next/image";
import { useMemo, useState } from "react";
import { projectFallbackPath } from "@/data/imagePaths";

type ProjectImageProps = Omit<ImageProps, "src" | "alt"> & {
  src: string;
  alt: string;
};

export default function ProjectImage({ src, alt, onError, ...props }: ProjectImageProps) {
  const fallbackSrc = useMemo(() => projectFallbackPath(src), [src]);
  const [currentSrc, setCurrentSrc] = useState(src);

  const handleError = (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
    if (currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    }

    if (typeof onError === "function") {
      onError(event);
    }
  };

  return <Image src={currentSrc} alt={alt} onError={handleError} {...props} />;
}
