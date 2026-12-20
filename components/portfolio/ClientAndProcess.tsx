"use client";

import { motion } from "framer-motion";
import { Artwork, Reveal, SectionCue } from "./Primitives";

const clients = [
  ["SPARC", "The redesign respects our history while finally presenting the clarity and confidence of the company we are today.", "Corporate website redesign", "-rotate-2"],
  ["KU TIYENI", "A genuinely intuitive product experience. Event discovery, checkout and mobile tickets now feel like one connected journey.", "Event ticketing platform", "rotate-2 lg:translate-y-10"],
  ["PACHIRU", "Pule Visuals translated our creative ambition into an identity that feels refined, expressive and unmistakably ours.", "Brand identity and web design", "-rotate-1"],
];
const process = [["Sketches", 2], ["Wireframes", 3], ["Concept", 4], ["Prototype", 5], ["Final product", 6]] as const;

export default function ClientAndProcess() {
  return <>
    <section className="bg-[#f3f3ef] px-5 py-24 text-black sm:px-8 sm:py-32 lg:px-12"><div className="mx-auto max-w-[1450px]"><Reveal><p className="text-[10px] font-bold uppercase tracking-[.24em]">[ Client experience ]</p><h2 className="mt-5 max-w-4xl text-5xl font-semibold tracking-[-.06em] sm:text-8xl">Good work changes the room.</h2></Reveal><div className="mt-16 grid gap-5 lg:grid-cols-3">{clients.map(([logo, quote, type, rotation], index) => <motion.figure key={logo} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .4 }} transition={{ delay: index * .1 }} whileHover={{ y: -10, rotate: 0 }} className={`flex min-h-[390px] flex-col justify-between rounded-3xl border border-black/10 bg-white p-7 shadow-2xl shadow-black/[.06] ${rotation}`}><div className="flex items-start justify-between"><strong className="text-2xl font-black tracking-[-.05em]">{logo}</strong><span aria-label="5 out of 5 stars" className="text-xs tracking-widest text-black/35">★★★★★</span></div><blockquote className="text-2xl font-medium leading-snug tracking-[-.025em]">“{quote}”</blockquote><figcaption className="border-t border-black/10 pt-5 text-xs font-bold uppercase tracking-[.16em] text-black/35">{type}</figcaption></motion.figure>)}</div><SectionCue>Behind the finished work</SectionCue></div></section>

    <section className="bg-black py-24 text-white sm:py-32"><div className="mb-12 px-5 sm:px-8 lg:px-12"><Reveal className="mx-auto flex max-w-[1450px] flex-col justify-between gap-6 lg:flex-row lg:items-end"><div><p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#09D35F]">[ Behind the process ]</p><h2 className="mt-5 text-5xl font-semibold tracking-[-.06em] sm:text-8xl">Before it looks easy.</h2></div><p className="max-w-sm text-sm leading-relaxed text-white/40">A project moves through many useful versions. Swipe through the transformation.</p></Reveal></div><div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 sm:px-8 lg:px-12">{process.map(([label, variant], index) => <motion.article key={label} initial={{ opacity: 0, x: 35 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .3 }} whileHover={{ y: -6 }} className="w-[82vw] shrink-0 snap-center sm:w-[54vw] lg:w-[36vw]"><Artwork variant={variant} className={`h-[460px] rounded-3xl ${index === process.length - 1 ? "bg-[#09D35F] text-white" : "bg-white/[.06] text-white"}`} /><div className="flex items-center justify-between py-5"><h3 className="text-2xl font-semibold">{label}</h3><span className="text-xs text-white/30">0{index + 1}</span></div></motion.article>)}</div></section>
  </>;
}
