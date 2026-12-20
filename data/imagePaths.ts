import type { ProjectMedia } from "@/types/portfolio";

const projectsRoot = "/portfolio-projects";
const defaultsRoot = "/images/defaults";

export function projectMediaPath(folder: string, file: string) {
  const isVideo = /\.mp4$/i.test(file);
  const normalized = file.replace(/\s+/g, "_");
  return `${projectsRoot}/${folder}/${isVideo ? "videos" : "images"}/${normalized}`;
}

export function defaultMediaPath(file: string) {
  const match = file.match(/(\d+)/);
  const index = match ? ((Number(match[1]) - 1) % 8) + 1 : 1;
  return `${defaultsRoot}/picture_${Math.min(index, 5)}.png`;
}

export function mediaPath(folder: string, media: ProjectMedia) {
  return projectMediaPath(folder, media.file);
}

/** Compatibility helper for non-portfolio image consumers. */
export function projectFallbackPath(src: string) {
  return defaultMediaPath(src.split("/").pop() ?? "picture1.png");
}
