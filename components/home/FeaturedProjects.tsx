"use client";

import ProjectMedia from "@/components/portfolio/ProjectMedia";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ScanEye } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { caseStudies } from "@/data/porfolio";
import type { CaseStudy } from "@/types/portfolio";
import CaseStudyDetail from "@/components/portfolio/CaseStudyDetail";
import { useProjectScrollController } from "@/components/portfolio/useProjectScrollController";

const featuredProjects = caseStudies.slice(0, 4);

function FeaturedCaseStudyCard({ study, index, isOpen, playVideo, onToggle, onClose, nextStudy, onNext, registerRef }: {
  study: CaseStudy;
  index: number;
  isOpen: boolean;
  playVideo: boolean;
  onToggle: () => void;
  onClose: () => void;
  nextStudy: CaseStudy;
  onNext: () => void;
  registerRef: (slug: string, node: HTMLElement | null) => void;
}) {
  const detailId = `home-case-study-${study.slug}`;
  const mediaLayoutId = `home-case-study-cover-${study.slug}`;

  return (
    <motion.article
      layout
      ref={(node) => registerRef(study.slug, node)}
      id={`home-${study.slug}`}
      transition={{ layout: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
      className={`relative overflow-hidden border border-black/10 bg-white text-white ${isOpen ? "" : "h-full"}`}
    >
      <AnimatePresence initial={false} mode="sync">
        {!isOpen && (
          <motion.div
            key="cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[100svh] overflow-hidden bg-[#101411]"
          >
            <button
              type="button"
              onClick={onToggle}
              aria-expanded={false}
              aria-controls={detailId}
              aria-label={`View case study for ${study.name}`}
              className="absolute inset-0 overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#09D35F]"
            >
              <motion.div layoutId={mediaLayoutId} className="absolute inset-0">
                <ProjectMedia folder={study.folder} media={study.coverMedia} alt={`${study.name} cover`} sizes="100vw" playVideo={playVideo} className="h-full w-full object-cover" />
              </motion.div>
              <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/95 via-white/55 to-white/5" />
            </button>

            <div className="pointer-events-none relative flex h-full flex-col justify-between p-6 sm:p-10 lg:p-14">
              <span className="w-fit rounded-full border border-white/25 bg-black/20 px-4 py-2 text-[10px] font-bold uppercase tracking-[.18em] text-white backdrop-blur-sm">
                {String(index + 1).padStart(2, "0")} / {study.year}
              </span>
              <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-3xl">
                  <p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#134000]">{study.category}</p>
                  <h3 className="mt-4 text-5xl font-semibold tracking-[-.06em] text-black sm:text-7xl lg:text-8xl">{study.name}</h3>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-black/70 sm:text-lg">{study.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={onToggle}
                  aria-expanded={false}
                  aria-controls={detailId}
                  className="pointer-events-auto group inline-flex w-fit shrink-0 items-center gap-4 rounded-full bg-[#09D35F] px-6 py-3.5 text-xs font-bold uppercase tracking-[.12em] text-[#101411] transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#09D35F]"
                >
                  <ScanEye className="h-4 w-4" aria-hidden="true" /> View case study <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {isOpen && (
          <motion.div
            key="detail"
            id={detailId}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="bg-white text-black"
          >
            <CaseStudyDetail study={study} index={index} nextStudy={nextStudy} onNext={onNext} onClose={onClose} mediaLayoutId={mediaLayoutId} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

export default function FeaturedProjects() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const activeIndex = useProjectScrollController(stackRef, featuredProjects.length, !openSlug);
  const cardRefs = useRef<Map<string, HTMLElement>>(new Map());

  const registerRef = useCallback((slug: string, node: HTMLElement | null) => {
    if (node) cardRefs.current.set(slug, node);
    else cardRefs.current.delete(slug);
  }, []);

  const scrollToCard = useCallback((slug: string) => {
    window.requestAnimationFrame(() => cardRefs.current.get(slug)?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }, []);

  const handleNext = useCallback((currentSlug: string) => {
    const currentIndex = featuredProjects.findIndex((study) => study.slug === currentSlug);
    const next = featuredProjects[(currentIndex + 1) % featuredProjects.length];
    setOpenSlug(next.slug);
    scrollToCard(next.slug);
  }, [scrollToCard]);

  const handleToggle = useCallback((slug: string) => {
    if (openSlug === slug) {
      setOpenSlug(null);
      return;
    }
    setOpenSlug(slug);
    scrollToCard(slug);
  }, [openSlug, scrollToCard]);

  return (
    <section id="portfolio" className="bg-[#f1f1f1] text-[#121212]">
      <div className="project-scroll-exit mx-auto mb-12 flex max-w-[1440px] items-end justify-between gap-6 px-5 pt-24 sm:px-8 sm:pt-32 lg:px-12">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.1rem] text-[#134000]">[ Selected work ]</p>
          <h2 className="text-5xl font-semibold tracking-[-0.06em] sm:text-7xl">Made by Pule</h2>
        </div>
        <Link href="/portfolio" className="hidden items-center gap-2 rounded-full border border-black/15 px-6 py-3 text-sm font-semibold transition hover:border-[#134000] hover:text-[#134000] sm:inline-flex">View all work <ArrowUpRight className="h-4 w-4" /></Link>
      </div>

      <div ref={stackRef} className="relative">
        {featuredProjects.map((study, index) => {
          const nextStudy = featuredProjects[(index + 1) % featuredProjects.length];
          const isOpen = openSlug === study.slug;
          return (
            <div key={study.slug} className={isOpen ? "relative z-30" : "project-scroll-panel sticky top-0 h-[100svh]"} style={{ zIndex: isOpen ? 30 : index + 1 }}>
              <FeaturedCaseStudyCard
                study={study}
                index={index}
                isOpen={isOpen}
                playVideo={index === activeIndex || isOpen}
                onToggle={() => handleToggle(study.slug)}
                onClose={() => setOpenSlug(null)}
                nextStudy={nextStudy}
                onNext={() => handleNext(study.slug)}
                registerRef={registerRef}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
