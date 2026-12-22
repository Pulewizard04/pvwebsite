"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { audiences } from "@/data/services";
import Reveal from "./Reveal";

export default function Audience() {
  return (
    <section className="relative overflow-hidden bg-[#f3f3ef] px-5 py-24 text-black sm:px-8 sm:py-32 lg:px-12">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#09D35F]/20 blur-[120px]" />
      <div className="relative mx-auto max-w-[1440px]">
        <Reveal className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.24em]">[ Who I work with ]</p>
            <h2 className="mt-5 max-w-2xl text-5xl font-semibold leading-[.95] tracking-[-.06em] sm:text-7xl">Built for brands ready to be seen.</h2>
          </div>
          <p className="max-w-lg text-lg leading-relaxed text-black/55 lg:justify-self-end">You don&apos;t need an agency retainer to look like a serious business. You need a consistent presence, a brand people recognise, and someone who understands both the marketing and the design.</p>
        </Reveal>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {audiences.map(({ icon: Icon, title, copy, need }, index) => (
            <motion.article key={title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.75, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }} whileHover={{ y: -8 }} className="group relative flex min-h-[360px] flex-col overflow-hidden rounded-[2rem] border border-black/10 bg-white p-7 shadow-xl shadow-black/[.04] sm:p-8">
              <Icon aria-hidden="true" strokeWidth={1} className="pointer-events-none absolute -bottom-10 -right-10 h-56 w-56 text-black/[.04] transition duration-700 group-hover:-rotate-6 group-hover:text-[#09D35F]/15" />
              <div className="flex items-center justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#09D35F] text-black transition group-hover:bg-[#134000] group-hover:text-[#09D35F]"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                <span className="text-[10px] font-bold text-black/30">0{index + 1}</span>
              </div>
              <h3 className="mt-10 text-3xl font-semibold tracking-[-.045em]">{title}</h3>
              <p className="mt-4 leading-relaxed text-black/55">{copy}</p>
              <p className="relative mt-auto flex items-center gap-2 border-t border-black/10 pt-5 text-[11px] font-bold uppercase tracking-[.12em] text-[#134000]"><Check className="h-3.5 w-3.5" aria-hidden="true" />{need}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
