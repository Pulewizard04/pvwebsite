"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function ServicesCTA() {
  return (
    <section className="relative overflow-hidden bg-black px-5 py-24 text-white sm:px-8 sm:py-36 lg:px-12">
      <motion.div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[70vw] w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5" animate={{ scale: [1, 1.12, 1], opacity: [0.5, 1, 0.5] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div aria-hidden="true" className="absolute left-1/2 top-1/2 h-[45vw] w-[45vw] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#09D35F]/15" animate={{ scale: [1.12, 1, 1.12] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className="relative mx-auto max-w-[1500px] text-center" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 1 }}>
        <p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#09D35F]">Your next customer is scrolling right now</p>
        <h2 className="mx-auto mt-8 max-w-6xl text-[clamp(3rem,8.5vw,8.5rem)] font-semibold leading-[.88] tracking-[-.07em]">Let&apos;s make sure they <span className="text-white/30">stop at you.</span></h2>
        <p className="mx-auto mt-8 max-w-lg text-base leading-relaxed text-white/55">Tell me about your business and where you want it to go. I&apos;ll come back with a clear plan and an honest quote.</p>
        <Link href="/contact" className="group mt-12 inline-flex min-h-16 items-center gap-6 rounded-full bg-[#09D35F] px-8 text-base font-bold text-black transition duration-300 hover:scale-105 hover:bg-white sm:min-h-20 sm:px-10 sm:text-lg">Start a project <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" /></Link>
      </motion.div>
    </section>
  );
}
