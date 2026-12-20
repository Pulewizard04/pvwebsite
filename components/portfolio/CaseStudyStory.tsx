"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Reveal, SectionCue } from "./Primitives";

const stages = [
  ["01", "Discovery", "The questions beneath the brief."], ["02", "Research", "Culture, audience and category signals."], ["03", "Concept", "A single idea strong enough to travel."], ["04", "Design", "The idea becomes a visual world."], ["05", "Iteration", "Pressure-testing every part of the system."], ["06", "Delivery", "A considered launch and useful handover."],
];

function Counter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true, amount: .7 });
  const [value, setValue] = useState(0);
  useEffect(() => { if (!visible) return; let frame = 0; const total = 42; const timer = window.setInterval(() => { frame += 1; setValue(Math.round(end * (1 - Math.pow(1 - frame / total, 3)))); if (frame >= total) window.clearInterval(timer); }, 28); return () => window.clearInterval(timer); }, [visible, end]);
  return <span ref={ref}>{value}{suffix}</span>;
}

export default function CaseStudyStory() {
  return <>
    <section id="case-study" className="bg-[#f3f3ef] px-5 py-24 text-black sm:px-8 sm:py-32 lg:px-12"><div className="mx-auto max-w-[1450px]"><Reveal className="grid gap-6 lg:grid-cols-2"><div><p className="text-[10px] font-bold uppercase tracking-[.24em]">[ Inside a case study ]</p><h2 className="mt-5 text-5xl font-semibold leading-[.95] tracking-[-.06em] sm:text-8xl">Nothing arrives fully formed.</h2></div><p className="max-w-lg self-end text-lg leading-relaxed text-black/50">The strongest outcomes come from a sequence of clear decisions. Each stage narrows the noise and strengthens the central idea.</p></Reveal>
      <div className="relative mt-20 grid gap-0 lg:grid-cols-6"><motion.div aria-hidden className="absolute left-[19px] top-0 h-full w-px origin-top bg-black/15 lg:left-0 lg:top-[19px] lg:h-px lg:w-full" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.6 }} />{stages.map(([number, title, copy], index) => <motion.article key={number} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .6 }} transition={{ delay: index * .07 }} className="group relative min-h-40 pl-14 lg:min-h-64 lg:pl-0 lg:pr-6 lg:pt-14"><span className="absolute left-3 top-3 h-3.5 w-3.5 rounded-full border border-black/30 bg-[#f3f3ef] transition duration-300 group-hover:scale-150 group-hover:bg-[#134000] hover:text-black lg:left-0" /><span className="text-[10px] font-bold text-black/30">{number}</span><h3 className="mt-4 text-2xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-black/45">{copy}</p></motion.article>)}</div><SectionCue>Numbers behind the craft</SectionCue></div></section>

    <section className="bg-white px-5 py-24 text-black sm:px-8 sm:py-28 lg:px-12"><div className="mx-auto max-w-[1450px]"><p className="mb-10 text-[10px] font-bold uppercase tracking-[.24em]">[ Numbers that matter ]</p><div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-black/10 lg:grid-cols-4">{[[100, "+", "Design concepts"], [40, "+", "Brands elevated"], [6, "+", "Creative disciplines"], [1000, "+", "Hours designing"]].map(([end, suffix, label]) => <div key={label} className="group min-h-56 bg-white p-6 transition hover:bg-[#09D35F] hover:text-white sm:p-8"><strong className="text-5xl font-semibold tracking-[-.06em] sm:text-7xl"><Counter end={Number(end)} suffix={String(suffix)} /></strong><p className="mt-14 text-xs font-bold uppercase tracking-[.14em] text-black/40 group-hover:text-black/60">{label}</p></div>)}</div></div></section>

    <section className="overflow-hidden bg-[#09D35F] px-5 py-24 text-white sm:px-8 sm:py-32 lg:px-12"><Reveal className="mx-auto max-w-[1450px]"><p className="text-[10px] font-bold uppercase tracking-[.24em]">[ A note from the studio ]</p><blockquote className="mt-8 max-w-7xl text-[clamp(3.5rem,8vw,8rem)] font-semibold leading-[.88] tracking-[-.065em]">“Design isn&apos;t decoration. <span className="text-white/65">It&apos;s how people remember you.</span>”</blockquote><p className="mt-12 -rotate-3 text-3xl font-semibold italic">— Pule.</p></Reveal></section>
  </>;
}
