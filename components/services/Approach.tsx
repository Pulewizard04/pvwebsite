"use client";

import { motion } from "framer-motion";
import { Clapperboard, Compass, PenTool, TrendingUp } from "lucide-react";
import Reveal from "./Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

const flow = [
  { icon: Compass, title: "Strategy", copy: "What to say, and who needs to hear it." },
  { icon: PenTool, title: "Design", copy: "How it looks, consistently, everywhere." },
  { icon: Clapperboard, title: "Content", copy: "What keeps people watching and coming back." },
  { icon: TrendingUp, title: "Results", copy: "Enquiries, sales and a loyal following." },
];

export default function Approach() {
  return (
    <section className="relative overflow-hidden bg-[#050806] px-5 py-24 text-white sm:px-8 sm:py-32 lg:px-12">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.16] [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_15%,transparent_70%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#09D35F]/10 blur-[140px]" />
      <div className="relative mx-auto max-w-[1440px]">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#09D35F]">[ The approach ]</p>
          <h2 className="mt-5 text-5xl font-semibold leading-[.95] tracking-[-.06em] sm:text-7xl">Marketing first. Design that makes it work.</h2>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-white/55">Most businesses buy marketing and design separately, then wonder why the feed, the flyers and the adverts never feel like one brand. I treat them as one job, so every piece pulls in the same direction.</p>
        </Reveal>

        <div className="relative mt-20">
          <motion.div aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px origin-left bg-gradient-to-r from-[#09D35F]/20 via-[#09D35F] to-[#09D35F]/20 md:block" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 1.6, ease }} />
          <motion.span aria-hidden="true" className="absolute top-[29px] hidden h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_14px_#09D35F] md:block" animate={{ left: ["12.5%", "87.5%"] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }} />
          <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
            {flow.map(({ icon: Icon, title, copy }, index) => (
              <motion.li key={title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.7, delay: 0.2 + index * 0.15, ease }} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
                <span className={`relative z-10 grid h-16 w-16 shrink-0 place-items-center rounded-2xl border ${index === flow.length - 1 ? "border-[#09D35F] bg-[#09D35F] text-black" : "border-white/15 bg-[#0d120e] text-[#09D35F]"}`}><Icon className="h-6 w-6" aria-hidden="true" /></span>
                <div>
                  <p className="text-[10px] font-bold text-white/30 md:mt-6">0{index + 1}</p>
                  <h3 className="mt-1 text-2xl font-semibold tracking-[-.04em]">{title}</h3>
                  <p className="mt-2 max-w-[15rem] text-sm leading-relaxed text-white/50">{copy}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
