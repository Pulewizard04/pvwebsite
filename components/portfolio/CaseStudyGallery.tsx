"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Images } from "lucide-react";
import { useCallback, useState } from "react";
import type { ProjectMedia as ProjectMediaType } from "@/types/portfolio";
import ProjectMedia from "./ProjectMedia";

export default function CaseStudyGallery({ folder, media, name }: { folder: string; media: ProjectMediaType[]; name: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const move = useCallback((direction: number) => {
    setActiveIndex((current) => (current + direction + media.length) % media.length);
  }, [media.length]);

  if (!media.length) return null;
  const activeMedia = media[activeIndex];

  return <div className="overflow-hidden rounded-[1.75rem] bg-[#111411] text-white shadow-xl shadow-black/10">
    <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:aspect-[2/1]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={activeMedia.file} initial={{ opacity: 0, scale: 1.025 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .99 }} transition={{ duration: .35, ease: [0.22, 1, 0.36, 1] }} drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={.12} onDragEnd={(_, info) => { if (info.offset.x < -55) move(1); else if (info.offset.x > 55) move(-1); }} className="absolute inset-0 grid place-items-center touch-pan-y bg-[#171b18] p-3 sm:p-6">
          <ProjectMedia folder={folder} media={activeMedia} alt={`${name} project image ${activeIndex + 1}`} sizes="(max-width: 768px) 100vw, 90vw" className="h-full w-full object-contain" />
        </motion.div>
      </AnimatePresence>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 to-transparent" />
      <button type="button" onClick={() => move(-1)} aria-label="Previous project image" className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition hover:border-[#09D35F] hover:bg-[#09D35F] hover:text-black sm:left-5 sm:h-12 sm:w-12"><ArrowLeft className="h-5 w-5" /></button>
      <button type="button" onClick={() => move(1)} aria-label="Next project image" className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition hover:border-[#09D35F] hover:bg-[#09D35F] hover:text-black sm:right-5 sm:h-12 sm:w-12"><ArrowRight className="h-5 w-5" /></button>
      <div className="absolute bottom-4 left-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.15em] text-white/75 sm:bottom-6 sm:left-6"><Images className="h-4 w-4 text-[#09D35F]" /><span>{String(activeIndex + 1).padStart(2, "0")} / {String(media.length).padStart(2, "0")}</span></div>
    </div>
    <div className="flex items-center justify-between gap-4 border-t border-white/10 px-4 py-3 sm:px-6">
      <p className="min-w-0 truncate text-xs font-medium text-white/55">{activeMedia.alt || `${name} — image ${activeIndex + 1}`}</p>
      <div className="flex shrink-0 items-center gap-1.5" aria-label="Choose project image">
        {media.map((item, index) => <button key={`${item.file}-${index}`} type="button" onClick={() => setActiveIndex(index)} aria-label={`Show image ${index + 1}`} aria-current={activeIndex === index ? "true" : undefined} className={`h-1.5 rounded-full transition-all ${activeIndex === index ? "w-7 bg-[#09D35F]" : "w-1.5 bg-white/30 hover:bg-white/65"}`} />)}
      </div>
    </div>
  </div>;
}
