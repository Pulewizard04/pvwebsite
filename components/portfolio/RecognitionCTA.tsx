"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal } from "./Primitives";

const names = ["Behance", "Awwwards", "CSS Design Awards", "Dribbble", "Figma Community"];

export default function RecognitionCTA() {
  return <>
    <section className="project-scroll-exit bg-white px-5 py-20 text-black sm:px-8 sm:py-28 lg:px-12"><div className="mx-auto max-w-[1450px]"><Reveal className="grid gap-7 lg:grid-cols-[.55fr_1.45fr]"><div><p className="text-[10px] font-bold uppercase tracking-[.24em]">[ Recognition ]</p><h2 className="mt-5 text-4xl font-semibold tracking-[-.05em]">Seen in good company.</h2></div><div className="border-t border-black/15">{names.map((name, index) => <motion.div key={name} whileHover={{ x: 8 }} className="group flex items-center justify-between border-b border-black/15 py-5"><span className="text-2xl font-semibold tracking-[-.03em] sm:text-4xl">{name}</span><span className="text-xs text-black/30 transition group-hover:text-[#134000]">0{index + 1} ↗</span></motion.div>)}</div></Reveal></div></section>

    <section className="relative overflow-hidden bg-black px-5 py-24 text-white sm:px-8 sm:py-36 lg:px-12"><motion.div aria-hidden className="absolute left-1/2 top-1/2 h-[55vw] w-[55vw] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#09D35F]/10" animate={{ scale: [1, 1.1, 1], rotate: 360 }} transition={{ scale: { duration: 7, repeat: Infinity }, rotate: { duration: 40, repeat: Infinity, ease: "linear" } }} /><Reveal className="relative mx-auto max-w-[1450px] text-center"><p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#09D35F]">The next project could be yours</p><h2 className="mx-auto mt-7 max-w-7xl text-[clamp(3.8rem,10vw,10rem)] font-black uppercase leading-[.82] tracking-[-.075em]">Ready to create something <span className="text-white/25">unforgettable?</span></h2><Link href="/contact" className="group mt-12 inline-flex min-h-16 items-center gap-8 rounded-full bg-[#09D35F] px-8 text-base font-bold text-black transition duration-300 hover:scale-105 hover:bg-[#134000] hover:text-black sm:min-h-20 sm:px-10">Start a project <span className="text-xl transition group-hover:translate-x-2">↗</span></Link></Reveal></section>
  </>;
}
