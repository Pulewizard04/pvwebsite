"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Compass } from "lucide-react";
import { services } from "@/data/services";
import { serviceVisuals } from "@/components/services/visuals";

const ease = [0.22, 1, 0.36, 1] as const;

/** The homepage tells the story in three beats: marketing first, design behind it, motion on top. */
const chapters = services.slice(0, 3).map((service, index) => ({
  ...service,
  bridge: [
    "Great marketing needs great design behind it",
    "Once it looks right, make it move",
    "See the reels in action below",
  ][index],
}));

const introCopy = "Your customers are already scrolling. I help small businesses, SMEs and personal brands give them a reason to stop, look and choose you.";

function Word({ word, index, total, progress }: { word: string; index: number; total: number; progress: MotionValue<number> }) {
  const start = index / total;
  const opacity = useTransform(progress, [start, start + 1 / total], [0.14, 1]);
  return <motion.span style={{ opacity }} className="mr-[.25em] inline-block">{word}</motion.span>;
}

function DiveIntro() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.55"] });
  const words = introCopy.split(" ");
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={ref} className="relative mx-auto max-w-[1440px] px-5 pb-20 pt-24 sm:px-8 sm:pb-28 sm:pt-32 lg:px-12">
      <div aria-hidden="true" className="absolute left-5 top-0 h-24 w-px bg-white/10 sm:left-8 lg:left-12">
        <motion.span className="block w-px bg-[#09D35F] shadow-[0_0_12px_#09D35F]" style={{ height: lineHeight }} />
      </div>
      <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.24em] text-[#09D35F]"><Compass className="h-4 w-4" aria-hidden="true" />[ What I offer ]</p>
      <h2 id="services-dive-heading" className="mt-8 max-w-6xl text-[clamp(2rem,4.6vw,4.6rem)] font-semibold leading-[1.02] tracking-[-.05em]">
        <span className="sr-only">{introCopy}</span>
        <span aria-hidden="true">{words.map((word, index) => <Word key={`${word}-${index}`} word={word} index={index} total={words.length} progress={scrollYProgress} />)}</span>
      </h2>
      <div className="mt-12 flex flex-wrap items-center gap-2 sm:gap-3">
        {chapters.map(({ key, icon: Icon, short }, index) => (
          <div key={key} className="flex items-center gap-2 sm:gap-3">
            <span className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[.04] py-1.5 pl-1.5 pr-4 text-xs font-semibold text-white/80">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#09D35F] text-black"><Icon className="h-3.5 w-3.5" aria-hidden="true" /></span>{short}
            </span>
            {index < chapters.length - 1 && <ArrowRight className="h-4 w-4 text-white/30" aria-hidden="true" />}
          </div>
        ))}
      </div>
    </div>
  );
}

function ChapterCopy({ chapter, compact = false }: { chapter: (typeof chapters)[number]; compact?: boolean }) {
  const Icon = chapter.icon;
  return (
    <div>
      <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.22em] text-white/45">
        <span className="grid h-9 w-9 place-items-center rounded-full border border-[#09D35F]/40 bg-[#09D35F]/10 text-[#09D35F]"><Icon className="h-4 w-4" aria-hidden="true" /></span>
        {chapter.number} / {chapter.kicker}
      </p>
      <p className="mt-6 text-sm font-semibold uppercase tracking-[.16em] text-[#09D35F]">{chapter.title}</p>
      <h3 className={`mt-3 max-w-xl font-semibold leading-[.98] tracking-[-.055em] ${compact ? "text-4xl sm:text-5xl" : "text-[clamp(2.6rem,4vw,4.25rem)]"}`}>{chapter.headline}</h3>
      <p className="mt-6 max-w-lg text-base leading-relaxed text-white/60">{chapter.pitch}</p>
      <ul className="mt-8 grid max-w-lg gap-x-6 gap-y-3 sm:grid-cols-2">
        {chapter.includes.slice(0, 4).map(({ label, icon: ItemIcon }) => (
          <li key={label} className="flex items-center gap-3 text-sm text-white/75">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[.04] text-[#09D35F]"><ItemIcon className="h-3.5 w-3.5" aria-hidden="true" /></span>{label}
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
        <Link href={`/services#${chapter.key}`} className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold text-black transition hover:bg-[#09D35F]">Explore {chapter.short.toLowerCase()} <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" /></Link>
        <span className="flex items-center gap-2 text-xs text-white/40"><ArrowDown className="h-3.5 w-3.5 text-[#09D35F]" aria-hidden="true" />{chapter.bridge}</span>
      </div>
    </div>
  );
}

function DesktopChapters() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(chapters.length - 1, Math.max(0, Math.floor(value * chapters.length)));
    setActive((current) => (current === next ? current : next));
  });
  const chapter = chapters[active];
  const Visual = serviceVisuals[chapter.key];

  return (
    <div ref={ref} className="relative hidden lg:block" style={{ height: `${chapters.length * 120}vh` }}>
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.18] [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
        <AnimatePresence mode="popLayout">
          <motion.span key={chapter.number} aria-hidden="true" initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -80 }} transition={{ duration: 0.8, ease }} className="pointer-events-none absolute -right-8 bottom-[-6vw] select-none text-[34vw] font-black leading-none tracking-[-.1em] text-white/[.025]">{chapter.number}</motion.span>
        </AnimatePresence>

        <div className="relative mx-auto grid w-full max-w-[1440px] grid-cols-[1fr_1.05fr] items-center gap-16 px-12 pt-20">
          <div>
            <div className="mb-12 flex items-center gap-3" role="tablist" aria-label="Service chapters">
              {chapters.map(({ key, icon: Icon, short }, index) => (
                <span key={key} role="tab" aria-selected={index === active} className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.12em] transition duration-500 ${index === active ? "border-[#09D35F] bg-[#09D35F] text-black" : index < active ? "border-white/20 text-white/60" : "border-white/10 text-white/30"}`}>
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />{short}
                </span>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={chapter.key} initial={{ opacity: 0, y: 30, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -30, filter: "blur(8px)" }} transition={{ duration: 0.55, ease }}>
                <ChapterCopy chapter={chapter} />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div key={chapter.key} initial={{ opacity: 0, scale: 0.9, rotate: -2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 1.06, rotate: 2 }} transition={{ duration: 0.6, ease }} className="mx-auto h-[min(70vh,580px)] max-w-[580px]">
                <div className="aspect-square h-full max-w-full"><Visual /></div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="absolute inset-x-12 bottom-8 mx-auto flex max-w-[1344px] items-center gap-4 text-[10px] font-bold uppercase tracking-[.18em] text-white/35">
          <span>{chapter.number}</span>
          <div className="h-px flex-1 bg-white/10"><motion.div className="h-px origin-left bg-[#09D35F]" style={{ scaleX: scrollYProgress }} /></div>
          <span>0{chapters.length}</span>
        </div>
      </div>
    </div>
  );
}

function MobileChapters() {
  return (
    <div className="space-y-24 px-5 pb-8 sm:px-8 lg:hidden">
      {chapters.map((chapter) => {
        const Visual = serviceVisuals[chapter.key];
        return (
          <motion.article key={chapter.key} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.8, ease }} className="mx-auto max-w-2xl">
            <ChapterCopy chapter={chapter} compact />
            <div className="mt-12"><Visual /></div>
          </motion.article>
        );
      })}
    </div>
  );
}

export default function ServicesDive() {
  return (
    <section id="services" className="relative bg-[#050806] text-white" aria-labelledby="services-dive-heading">
      <DiveIntro />
      <DesktopChapters />
      <MobileChapters />
    </section>
  );
}
