"use client";

import { motion } from "framer-motion";
import type { ProjectMedia as ProjectMediaType } from "@/types/portfolio";
import ProjectMedia, { mediaContainerClass, mediaFitClass } from "./ProjectMedia";

export default function CaseStudyGallery({ folder, media, name }: { folder: string; media: ProjectMediaType[]; name: string }) {
  if (!media.length) return null;
  return <div className="grid gap-4 md:grid-cols-12">{media.map((item, index) => <motion.figure key={`${item.file}-${index}`} initial={{ opacity: 0, y: 24, filter: "blur(6px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.65, delay: (index % 3) * 0.08 }} className={`group overflow-hidden rounded-2xl border border-black/10 bg-white shadow-xl shadow-black/[.06] ${item.layout === "full" ? "md:col-span-12" : index % 3 === 0 ? "md:col-span-7" : index % 3 === 1 ? "md:col-span-5" : "md:col-span-6"}`}><div className={mediaContainerClass(item)}><ProjectMedia folder={folder} media={item} alt={`${name} media ${index + 2}`} sizes={item.layout === "full" ? "100vw" : "(max-width: 768px) 100vw, 50vw"} className={`h-full w-full ${mediaFitClass(item)} transition-transform duration-700 group-hover:scale-105`} /></div></motion.figure>)}</div>;
}
