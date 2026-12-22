"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, Plus, Sparkles } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { caseStudies } from "@/data/porfolio";
import type { CaseStudy } from "@/types/portfolio";
import ProjectMedia from "./ProjectMedia";
import CaseStudyDetail from "./CaseStudyDetail";

const partnerProjects = caseStudies.filter((study) => study.category !== "Personal Project");

function PartnerCard({ study, index, expanded, onToggle, nextStudy, onNext, registerRef }: { study: CaseStudy; index: number; expanded: boolean; onToggle: () => void; nextStudy: CaseStudy; onNext: () => void; registerRef: (slug: string, node: HTMLElement | null) => void }) {
  const cardId = `partner-project-${study.slug}`;
  const mediaLayoutId = `portfolio-case-study-cover-${study.slug}`;
  return <motion.article ref={(node) => registerRef(study.slug, node)} layout transition={{ layout: { duration: .5, ease: [0.22, 1, .36, 1] } }} className={`group relative scroll-mt-24 overflow-hidden rounded-[1.6rem] border border-black/10 bg-white ${expanded ? "lg:col-span-2" : ""}`}>
    <AnimatePresence initial={false}>
      {!expanded && <motion.div key="cover" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .2 }}>
        <button type="button" onClick={onToggle} aria-expanded={false} aria-controls={cardId} className="block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#09D35F]">
          <div className="relative aspect-[4/3] overflow-hidden bg-[#121512]"><motion.div layoutId={mediaLayoutId} className="absolute inset-0"><ProjectMedia folder={study.folder} media={study.coverMedia} alt={`${study.name} project cover`} sizes="(max-width: 768px) 100vw, 50vw" playVideo className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]" /></motion.div><div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" /><span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-[8px] font-bold uppercase tracking-[.15em] text-white backdrop-blur">{study.category}</span><span className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white sm:bottom-6 sm:left-6 sm:right-6"><span><span className="mb-2 block text-[9px] font-bold uppercase tracking-[.18em] text-[#09D35F]">{study.year} / Project {String(index + 1).padStart(2, "0")}</span><span className="block max-w-2xl text-2xl font-semibold leading-[.95] tracking-[-.05em] sm:text-4xl">{study.name}</span></span><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10 backdrop-blur transition group-hover:bg-[#09D35F] group-hover:text-black"><Plus className="h-4 w-4 transition-transform duration-300" /></span></span></div>
        </button>
      </motion.div>}
      {expanded && <motion.div key="detail" id={cardId} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .25 }} className="min-w-0"><CaseStudyDetail study={study} index={index} nextStudy={nextStudy} onNext={onNext} onClose={onToggle} mediaLayoutId={mediaLayoutId} /></motion.div>}
    </AnimatePresence>
  </motion.article>;
}

export default function ProjectGallery() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const cardRefs = useRef<Map<string, HTMLElement>>(new Map());
  const registerRef = useCallback((slug: string, node: HTMLElement | null) => {
    if (node) cardRefs.current.set(slug, node);
    else cardRefs.current.delete(slug);
  }, []);
  const scrollToCard = useCallback((slug: string) => {
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
      cardRefs.current.get(slug)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }));
  }, []);
  const openCard = useCallback((slug: string) => {
    setOpenSlug(slug);
    scrollToCard(slug);
  }, [scrollToCard]);
  return <section id="partners" className="bg-[#f5f4f0] px-5 py-20 text-black sm:px-8 sm:py-28 lg:px-12 lg:py-36">
    <div className="mx-auto max-w-[1500px]"><div className="mb-12 flex flex-col gap-8 lg:mb-16 lg:flex-row lg:items-end lg:justify-between"><div><p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.24em] text-[#134000]"><Sparkles className="h-4 w-4" /> Creative partners / shared ambition</p><h2 className="mt-5 max-w-4xl text-5xl font-semibold leading-[.88] tracking-[-.07em] sm:text-8xl">Good things<br />made together<span className="text-[#09D35F]">.</span></h2></div><p className="max-w-md text-sm leading-7 text-black/55 sm:text-base">A selection of identities, motion and digital work shaped alongside ambitious people and teams. Open a project to see the story behind the frame.</p></div>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">{partnerProjects.map((study, index) => { const nextStudy = partnerProjects[(index + 1) % partnerProjects.length]; return <PartnerCard key={study.slug} study={study} index={index} expanded={openSlug === study.slug} nextStudy={nextStudy} registerRef={registerRef} onToggle={() => openSlug === study.slug ? setOpenSlug(null) : openCard(study.slug)} onNext={() => openCard(nextStudy.slug)} />; })}</div>
      <div className="mt-8 flex items-center gap-3 border-t border-black/10 pt-5 text-[9px] font-bold uppercase tracking-[.2em] text-black/35"><span className="h-px w-8 bg-[#09D35F]" /> Selected collaborations / 2023—2026 <ArrowDownRight className="ml-auto h-4 w-4" /></div>
    </div>
  </section>;
}
