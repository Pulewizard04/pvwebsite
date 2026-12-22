export type MediaType = "image" | "gif" | "video";
export type MediaLayout = "wide" | "tall" | "square" | "standard" | "full";
export type MediaOrientation = "landscape" | "portrait" | "square";
export type MediaRole = "cover" | "gallery";

export type ProjectMedia = {
  type: MediaType;
  file: string;
  layout?: MediaLayout;
  orientation: MediaOrientation;
  role?: MediaRole;
  alt?: string;
};

export type ProcessStep = { title: string; description: string };

export type CaseStudy = {
  id: string;
  slug: string;
  /** Folder name inside /public/images/projects. */
  folder: string;
  name: string;
  category: string;
  group: string;
  year: string;
  summary: string;
  description: string;
  featured: boolean;
  accent: string;
  coverMedia: ProjectMedia;
  projectVideo?: ProjectMedia;
  media: ProjectMedia[];
  overview: string;
  clientBrief: string;
  targetAudience: string;
  purpose: string;
  challenge: string;
  objectives: string[];
  services: string[];
  research: string;
  process: ProcessStep[];
  visualIdentity: string;
  finalSolution: string;
  tools: string[];
  technologies: string[];
  deliverables: string[];
  outcome: string;
};
