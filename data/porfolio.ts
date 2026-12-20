import type { CaseStudy, ProjectMedia } from "@/types/portfolio";

type Seed = Pick<CaseStudy, "id" | "slug" | "folder" | "name" | "category" | "group" | "year" | "summary" | "services" | "coverMedia" | "media">;
const image = (file: string): ProjectMedia => ({ type: "image", file, orientation: "landscape" });
const video = (file: string): ProjectMedia => ({ type: "video", file, orientation: "landscape" });
const gallery = (imageFiles: string[] = [1, 2, 3, 4, 5].map((n) => `picture_${n}.jpg`)): ProjectMedia[] => [video("video_2.mp4"), ...imageFiles.map(image)];

// This ordered manifest is the source of truth for the ten selected projects.
const projects: Seed[] = [
  { id: "nyani-app-walkthrough", slug: "nyani-app-walkthrough", folder: "01-nyani-app-walkthrough", name: "Nyani App Walkthrough Motion Graphic", category: "Motion Design", group: "Motion", year: "2026", summary: "Motion graphics showcasing the Nyani AI learning platform through product walkthroughs and instructional animation.", services: ["Motion Design", "Product Walkthrough", "Storytelling"], coverMedia: video("video_1.mp4"), media: gallery() },
  { id: "techpoint-brand-design", slug: "techpoint-brand-design", folder: "02-techpoint-brand-design", name: "TechPoint Brand Design", category: "Brand Identity", group: "Branding", year: "2026", summary: "A visual identity direction for a technology brand, built around making technology more accessible and practical.", services: ["Brand Identity", "Art Direction", "Applications"], coverMedia: video("video_1.mp4"), media: gallery() },
  { id: "265-imports", slug: "265-imports", folder: "03-265-imports", name: "265 Imports", category: "Brand Identity", group: "Branding", year: "2026", summary: "A cohesive identity system and visual communication for 265 Imports.", services: ["Visual Identity", "Brand Strategy", "Applications"], coverMedia: video("video_1.mp4"), media: gallery() },
  { id: "am-laundry", slug: "am-laundry", folder: "04-am-laundry", name: "A&M Laundry Logo Design", category: "Logo & Brand Identity", group: "Branding", year: "2026", summary: "A fresh, reliable identity for a modern laundry and garment-care service.", services: ["Logo Design", "Brand Identity", "Applications"], coverMedia: video("video_1.mp4"), media: gallery() },
  { id: "kometsa-production", slug: "kometsa-production", folder: "05-kometsa-production", name: "Kometsa Production Logo Design", category: "Logo Design", group: "Branding", year: "2026", summary: "A distinctive identity for a creative production brand focused on storytelling and professional production.", services: ["Logo Design", "Art Direction", "Motion"], coverMedia: video("video_1.mp4"), media: gallery(["picture_1.png", "picture_2.png", "picture_3.png", "picture_4.png", "picture_5.jpg"]) },
  { id: "prime-systems-mw", slug: "prime-systems-mw", folder: "06-prime-systems-mw", name: "Prime Systems MW", category: "Brand Design", group: "Branding", year: "2026", summary: "A professional identity and visual language for a technology and systems business.", services: ["Brand Design", "Visual Identity", "Applications"], coverMedia: video("video_1.mp4"), media: gallery() },
  { id: "plated-by-sam", slug: "plated-by-sam", folder: "07-plated-by-sam", name: "Plated By Sam", category: "Brand Identity", group: "Branding", year: "2026", summary: "A contemporary food brand identity bringing together visual design and food presentation.", services: ["Brand Identity", "Art Direction", "Packaging"], coverMedia: video("video_1.mp4"), media: gallery() },
  { id: "alonda-redesign", slug: "alonda-redesign", folder: "08-alonda-redesign", name: "Alonda Redesign", category: "Personal Project", group: "Digital", year: "2026", summary: "An independent redesign exploration for a convenience platform connecting motorists with roadside services.", services: ["Personal Project", "Brand Design", "Digital"], coverMedia: video("video_1.mp4"), media: gallery() },
  { id: "beauty-works-by-sue", slug: "beauty-works-by-sue", folder: "09-beauty-works-by-sue", name: "Beauty Works By Sue Logo Design", category: "Logo Design", group: "Branding", year: "2026", summary: "A polished, recognisable logo direction for a beauty-focused brand.", services: ["Logo Design", "Art Direction", "Branding"], coverMedia: video("video_1.mp4"), media: gallery(["picture_1.png", "picture_2.png", "picture_3.png", "picture_4.png", "picture_5.png"]) },
  { id: "uncle-timos-assorted-plug", slug: "uncle-timos-assorted-plug", folder: "10-uncle-timos-assorted-plug", name: "Uncle Timo's Assorted Plug", category: "Brand Design", group: "Branding", year: "2026", summary: "A flexible retail identity designed to work across product promotions, social media and packaging.", services: ["Brand Design", "Visual Identity", "Applications"], coverMedia: video("video_1.mp4"), media: gallery() },
];

export const caseStudies: CaseStudy[] = projects.map((project) => ({
  ...project, description: project.summary, featured: true, accent: "text-[#134000]", overview: project.summary,
  challenge: `Create a distinctive and flexible visual world for ${project.name}.`,
  objectives: ["Create a memorable visual system.", "Bring clarity and consistency to key touchpoints.", "Build assets that can grow with the project."],
  research: "The creative direction responds to the audience, context and moments where the project needs to work hardest.",
  process: [{ title: "Discover", description: "Find the insight and visual territory." }, { title: "Direct", description: "Establish a clear point of view." }, { title: "Craft", description: "Develop the details and applications." }, { title: "Launch", description: "Prepare a flexible toolkit." }],
  visualIdentity: "A considered visual language with a distinctive presence and room to evolve.", finalSolution: "A creative system designed to work across relevant media.",
  tools: ["Figma", "Adobe Creative Cloud"], technologies: ["Figma"], deliverables: project.services, outcome: "A more memorable and cohesive project experience.",
}));

export const portfolioGroups = ["All", ...new Set(caseStudies.map((study) => study.group))];
