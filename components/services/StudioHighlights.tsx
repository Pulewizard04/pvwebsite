"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal from "./Reveal";
import SectionCue from "./SectionCue";

const stats = [["08", "Connected disciplines"], ["01", "Consistent creative lead"], ["100%", "Built around your brief"], ["â", "Room for the idea to grow"]];

export function StudioPulse() {
  return <section className="overflow-hidden bg-[#09D35F] text-white">
    <div className="flex overflow-hidden border-b border-black/15 py-4"><motion.p className="shrink-0 text-sm font-black uppercase tracking-[.18em]" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }}>Strategy in every pixel â Movement with meaning â Built to be remembered â Strategy in every pixel â Movement with meaning â Built to be remembered â&nbsp;</motion.p><motion.p aria-hidden className="shrink-0 text-sm font-black uppercase tracking-[.18em]" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }}>Strategy in every pixel â Movement with meaning â Built to be remembered â Strategy in every pixel â Movement with meaning â Built to be remembered â&nbsp;</motion.p></div>
    <div className="mx-auto grid max-w-[1500px] grid-cols-2 lg:grid-cols-4">{stats.map(([value, label], index) => <motion.div key={label} initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .08 }} className="min-h-48 border-b border-r border-black/15 p-6 sm:min-h-56 sm:p-8"><strong className="text-5xl font-semibold tracking-[-.06em] sm:text-7xl">{value}</strong><p className="mt-12 max-w-[12rem] text-xs font-bold uppercase leading-relaxed tracking-[.14em] text-black/55">{label}</p></motion.div>)}</div>
  </section>;
}

const benefits = ["A clear strategic position", "A system your team can actually use", "A distinctive visual world", "A thoughtful launch, not a hand-off"];

export function ProjectProof() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const beforeY = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const afterY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return <section ref={sectionRef} className="bg-black px-5 py-24 text-white sm:px-8 sm:py-32 lg:px-12">
    <div className="mx-auto max-w-[1500px]"><Reveal className="grid gap-7 lg:grid-cols-2"><div><p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#09D35F]">[ The shift ]</p><h2 className="mt-5 max-w-3xl text-5xl font-semibold leading-[.95] tracking-[-.06em] sm:text-8xl">From present to impossible to miss.</h2></div><p className="max-w-lg self-end text-lg leading-relaxed text-white/45">The output changes by project. The effect should not: more clarity inside the team, more confidence in the market, and a brand people can recognise without seeing the logo.</p></Reveal>
      <div className="mt-16 grid gap-4 lg:grid-cols-[1fr_1.4fr]">
        <motion.article whileHover={{ y: -5, scale: .995 }} className="relative min-h-[440px] overflow-hidden rounded-3xl border border-white/10 bg-white/[.04] p-7"><span className="text-[10px] font-bold uppercase tracking-[.2em] text-white/35">Before / scattered signals</span><motion.div style={{ y: beforeY }} className="absolute inset-0 grid place-items-center will-change-transform"><div className="relative h-60 w-60"><span className="absolute left-2 top-10 h-20 w-32 -rotate-12 rounded-2xl border border-white/15 transition-transform duration-500 hover:rotate-3" /><span className="absolute right-0 top-20 h-28 w-28 rotate-12 rounded-full border border-white/15" /><span className="absolute bottom-0 left-16 grid h-24 w-36 place-items-center rounded-2xl bg-white/5 text-5xl font-black text-white/15">?</span></div></motion.div></motion.article>
        <motion.article whileHover={{ y: -5, scale: .995 }} className="relative min-h-[440px] overflow-hidden rounded-3xl bg-[#09D35F] p-7 text-black"><span className="text-[10px] font-bold uppercase tracking-[.2em] text-black/50">After / one magnetic system</span><motion.div style={{ y: afterY }} className="absolute inset-0 grid place-items-center will-change-transform"><motion.div animate={{ rotate: 360 }} transition={{ duration: 28, repeat: Infinity, ease: "linear" }} className="grid h-64 w-64 place-items-center rounded-full border border-black/20 sm:h-72 sm:w-72"><div className="grid h-40 w-40 place-items-center rounded-full bg-black text-7xl font-black text-[#09D35F] transition-transform duration-500 hover:scale-105">PV</div></motion.div></motion.div><span className="absolute bottom-7 right-7 text-xs font-bold uppercase tracking-[.18em]">Clarity â recognition</span></motion.article>
      </div>
      <div className="mt-4 grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2 lg:grid-cols-4">{benefits.map((benefit, index) => <div key={benefit} className="bg-[#111] p-6"><span className="text-xs text-[#09D35F]">0{index + 1}</span><p className="mt-8 text-lg font-semibold leading-snug">{benefit}</p></div>)}</div>
      <SectionCue label="what you receive" dark />
    </div>
  </section>;
}

