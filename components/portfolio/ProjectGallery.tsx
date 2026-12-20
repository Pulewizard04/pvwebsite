"use client";

import ProjectMedia from "./ProjectMedia";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ScanEye } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { caseStudies, portfolioGroups } from "@/data/porfolio";
import type { CaseStudy } from "@/types/portfolio";
import CaseStudyDetail from "./CaseStudyDetail";
import { Reveal } from "./Primitives";
import { useProjectScrollController } from "./useProjectScrollController";

function ExhibitionCard({
  study,
  index,
  isOpen,
  playVideo,
  onToggle,
  nextStudy,
  onNext,
  registerRef,
}: {
  study: CaseStudy;
  index: number;
  isOpen: boolean;
  playVideo: boolean;
  onToggle: () => void;
  nextStudy: CaseStudy;
  onNext: () => void;
  registerRef: (slug: string, node: HTMLElement | null) => void;
}) {
  const detailId = `case-study-${study.slug}`;
  const mediaLayoutId = `case-study-cover-${study.slug}`;

  return (
    <motion.article layout ref={(node) => registerRef(study.slug, node)} id={study.slug} transition={{ layout: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }} className={`relative overflow-hidden bg-white text-black ${isOpen ? "" : "h-full"}`}>
      <AnimatePresence initial={false} mode="sync">
        {!isOpen && <motion.div key="cover" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} className="relative h-[100svh] overflow-hidden bg-[#101411]">
          <button type="button" onClick={onToggle} aria-expanded={false} aria-controls={detailId} aria-label={`View case study for ${study.name}`} className="group absolute inset-0 overflow-hidden bg-[#121212] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#09D35F]">
            <motion.div layoutId={mediaLayoutId} className="absolute inset-0"><ProjectMedia folder={study.folder} media={study.coverMedia} alt={`${study.name} cover`} sizes="100vw" playVideo={playVideo} className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]" /></motion.div>
            <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/95 via-white/55 to-white/5" />
          </button>
          <div className="pointer-events-none relative flex h-full flex-col justify-between p-6 sm:p-10 lg:p-14">
            <span className="w-fit rounded-full border border-white/25 bg-black/20 px-4 py-2 text-[10px] font-bold uppercase tracking-[.18em] text-white backdrop-blur-sm">{String(index + 1).padStart(2, "0")} / {study.year}</span>
            <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-3xl"><p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#134000]">{study.category}</p><h3 className="mt-4 text-5xl font-semibold tracking-[-.06em] text-black sm:text-7xl lg:text-8xl">{study.name}</h3><p className="mt-5 max-w-xl text-base leading-relaxed text-black/70 sm:text-lg">{study.summary}</p></div>
              <button type="button" onClick={onToggle} aria-expanded={false} aria-controls={detailId} className="pointer-events-auto group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-[#09D35F] px-6 py-3.5 text-xs font-bold uppercase tracking-[.12em] text-[#101411] transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#09D35F]"><ScanEye className="h-4 w-4" aria-hidden="true" /> View case study <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" /></button>
            </div>
          </div>
        </motion.div>}
        {isOpen && <motion.div key="detail" id={detailId} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="bg-white text-black"><CaseStudyDetail study={study} index={index} nextStudy={nextStudy} onNext={onNext} onClose={onToggle} mediaLayoutId={mediaLayoutId} /></motion.div>}
      </AnimatePresence>
    </motion.article>
  );
}

export default function ProjectGallery() {
  const [activeGroup, setActiveGroup] = useState<string>("All");
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const filtered = activeGroup === "All" ? caseStudies : caseStudies.filter((study) => study.group === activeGroup);
  const stackRef = useRef<HTMLDivElement>(null);
  const activeIndex = useProjectScrollController(stackRef, filtered.length, !openSlug);
  const cardRefs = useRef<Map<string, HTMLElement>>(new Map());

  const registerRef = useCallback((slug: string, node: HTMLElement | null) => {
    if (node) cardRefs.current.set(slug, node);
    else cardRefs.current.delete(slug);
  }, []);

  const scrollToCard = useCallback((slug: string) => {
    window.requestAnimationFrame(() => {
      cardRefs.current.get(slug)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  const handleToggle = useCallback(
    (slug: string) => {
      setOpenSlug((current) => (current === slug ? null : slug));
    },
    [],
  );

  const handleNext = useCallback(
    (currentSlug: string) => {
      const currentIndex = caseStudies.findIndex((study) => study.slug === currentSlug);
      const next = caseStudies[(currentIndex + 1) % caseStudies.length];
      setActiveGroup("All");
      setOpenSlug(next.slug);
      scrollToCard(next.slug);
    },
    [scrollToCard],
  );

  return (
    <section id="spotlight" className="bg-[#f3f3ef] px-5 py-24 text-black sm:px-8 sm:py-32 lg:px-12">
      <div className="project-scroll-exit mx-auto max-w-[1500px]">
        <Reveal>
          <p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#134000]">[ Interactive exhibition ]</p>
          <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="text-5xl font-semibold tracking-[-.06em] sm:text-8xl">
              Ten projects.
              <br />
              Ten case studies.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-black/50">
              Select any project to expand a full case study in place — the thinking, the process and the outcome behind
              the work. Only one story opens at a time.
            </p>
          </div>
        </Reveal>

        <div role="group" aria-label="Filter projects by discipline" className="my-12 flex flex-wrap gap-2">
          {portfolioGroups.map((group) => (
            <button
              key={group}
              type="button"
              aria-pressed={activeGroup === group}
              onClick={() => setActiveGroup(group)}
              className={`rounded-full border px-4 py-2 text-xs font-bold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#134000] ${
                activeGroup === group
                  ? "border-black bg-black text-white"
                  : "border-black/15 text-black/55 hover:border-black/50 hover:text-black"
              }`}
            >
              {group}
            </button>
          ))}
        </div>

        <motion.div ref={stackRef} layout className="relative left-1/2 w-screen -translate-x-1/2">
          <AnimatePresence mode="popLayout">
            {filtered.map((study, filteredIndex) => {
              const globalIndex = caseStudies.findIndex((item) => item.slug === study.slug);
              const nextStudy = caseStudies[(globalIndex + 1) % caseStudies.length];
              const isOpen = openSlug === study.slug;
              return (
                <motion.div
                  key={study.slug}
                  layout
                  className={`${isOpen ? "relative z-30" : "project-scroll-panel sticky top-0 h-[100svh]"}`}
                  style={{ zIndex: isOpen ? 30 : globalIndex + 1 }}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ExhibitionCard
                    study={study}
                    index={globalIndex}
                    isOpen={isOpen}
                    playVideo={filteredIndex === activeIndex || isOpen}
                    onToggle={() => handleToggle(study.slug)}
                    nextStudy={nextStudy}
                    onNext={() => handleNext(study.slug)}
                    registerRef={registerRef}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
