"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionCue from "./SectionCue";

const items = ["Brand guidelines", "Source files", "Responsive design", "Motion assets", "Figma files", "Optimisation", "Documentation", "Ongoing support"];

export default function Deliverables() {
  return <section className="relative overflow-hidden bg-white px-5 py-24 text-black sm:px-8 sm:py-36 lg:px-12">
    <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-[#09D35F]/20 blur-[120px]" />
    <div className="relative mx-auto max-w-[1400px]"><Reveal className="grid gap-6 lg:grid-cols-2"><div><p className="text-[10px] font-bold uppercase tracking-[.24em]">[ Beyond deliverables ]</p><h2 className="mt-5 max-w-3xl text-5xl font-semibold leading-[.95] tracking-[-.06em] sm:text-8xl">What you actually receive.</h2></div><p className="max-w-lg self-end text-lg leading-relaxed text-black/50">Not a folder of pretty files. A usable creative system, carefully organised and ready to do real work.</p></Reveal>
      <motion.div className="mt-20 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" initial={false} whileInView="show" viewport={{ once: true, amount: .15 }} variants={{ show: { transition: { staggerChildren: .08 } } }}>{items.map((item, index) => <motion.article key={item} variants={{ show: { opacity: 1, y: 0, scale: 1, transition: { duration: .65, ease: [0.22, 1, 0.36, 1] } } }} whileHover={{ y: -8, rotate: index % 2 ? 1 : -1 }} className={`flex min-h-[230px] flex-col justify-between rounded-3xl border border-black/10 bg-white/70 p-6 shadow-xl shadow-black/[.04] backdrop-blur-xl ${index === 2 || index === 5 ? "lg:translate-y-8" : ""}`}><div className="flex items-center justify-between"><span className="text-[10px] font-bold text-black/30">0{index + 1}</span><span className="h-2 w-2 rounded-full bg-[#09D35F]" /></div><h3 className="text-2xl font-semibold tracking-[-.035em]">{item}</h3></motion.article>)}</motion.div>
      <SectionCue label="let's make something" />
    </div>
  </section>;
}
