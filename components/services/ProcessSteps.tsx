"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/data/services";
import Reveal from "./Reveal";

export default function ProcessSteps() {
  return (
    <section className="relative overflow-hidden bg-[#050806] px-5 py-24 text-white sm:px-8 sm:py-32 lg:px-12">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.14] [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div className="relative mx-auto max-w-[1440px]">
        <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#09D35F]">[ How it works ]</p>
            <h2 className="mt-5 max-w-2xl text-5xl font-semibold leading-[.95] tracking-[-.06em] sm:text-7xl">Simple process. Clear communication.</h2>
          </div>
          <p className="max-w-lg text-lg leading-relaxed text-white/50 lg:justify-self-end">You always know what is happening, what is next and what you are paying for. No jargon, no surprises.</p>
        </Reveal>

        <ol className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map(({ icon: Icon, title, copy }, index) => (
            <motion.li key={title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }} className="group relative flex min-h-[300px] flex-col rounded-[2rem] border border-white/10 bg-white/[.03] p-7 transition duration-500 hover:border-[#09D35F]/50 hover:bg-[#09D35F]/[.06]">
              <div className="flex items-center justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl border border-white/15 text-[#09D35F] transition duration-500 group-hover:border-[#09D35F] group-hover:bg-[#09D35F] group-hover:text-black"><Icon className="h-6 w-6" aria-hidden="true" /></span>
                <span className="text-5xl font-semibold tracking-[-.08em] text-white/[.08]">0{index + 1}</span>
              </div>
              <h3 className="mt-auto pt-12 text-2xl font-semibold tracking-[-.04em]">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/50">{copy}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
