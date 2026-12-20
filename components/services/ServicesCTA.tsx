"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function ServicesCTA() {
  return <section className="relative overflow-hidden bg-black px-5 py-24 text-white sm:px-8 sm:py-36 lg:px-12">
    <motion.div aria-hidden className="absolute left-1/2 top-1/2 h-[70vw] w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5" animate={{ scale: [1, 1.12, 1], opacity: [.5, 1, .5] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} /><motion.div aria-hidden className="absolute left-1/2 top-1/2 h-[45vw] w-[45vw] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#09D35F]/10" animate={{ scale: [1.12, 1, 1.12] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
    <motion.div className="relative mx-auto max-w-[1500px] text-center" initial={false} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, amount: .35 }} transition={{ duration: 1 }}><p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#09D35F]">One good idea can change everything</p><h2 className="mx-auto mt-8 max-w-7xl text-[clamp(3.4rem,9.5vw,9.5rem)] font-black uppercase leading-[.83] tracking-[-.07em]">Ready to build something <span className="text-white/25">people remember?</span></h2><Link href="/contact" className="group mt-12 inline-flex min-h-16 items-center gap-8 rounded-full bg-[#09D35F] px-8 text-base font-bold text-black shadow-[0_0_50px_rgba(51,84,255,.12)] transition duration-300 hover:scale-105 hover:bg-[#134000] hover:text-black sm:min-h-20 sm:px-10 sm:text-lg">Let&apos;s create together <span className="text-2xl transition-transform group-hover:translate-x-2">â</span></Link></motion.div>
  </section>;
}

