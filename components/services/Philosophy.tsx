"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionCue from "./SectionCue";

const statements = [
  ["Attention is cheap.", "Meaning is not.", "We design for the second look—the moment an experience becomes a memory."],
  ["Style begins", "with a reason.", "Before shape, colour or motion, we find the truth that gives every creative decision direction."],
  ["One idea.", "Every touchpoint.", "Identity, interface and movement become one coherent world, made to expand without losing itself."],
];

export default function Philosophy() {
  return <section className="bg-[#f3f3ef] px-5 py-24 text-black sm:px-8 sm:py-36 lg:px-12">
    <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-[.65fr_1.35fr]">
      <div><div className="sticky top-32"><p className="text-[10px] font-bold uppercase tracking-[0.24em]">[ Our philosophy ]</p><p className="mt-5 max-w-sm text-sm leading-relaxed text-black/45">We create with enough clarity to be understood and enough tension to be remembered.</p><motion.div className="mt-10 aspect-square max-w-sm overflow-hidden rounded-full border border-black/15" animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}><div className="grid h-full w-full place-items-center"><div className="h-1/2 w-px bg-black/20" /><div className="absolute h-px w-1/2 bg-black/20" /><span className="absolute h-4 w-4 rounded-full bg-[#09D35F]" /></div></motion.div></div></div>
      <div>{statements.map(([eyebrow, heading, copy], index) => <Reveal key={heading} className="grid content-center border-t border-black/15 py-14 sm:py-20"><span className="mb-6 text-xs font-bold text-black/25">0{index + 1}</span><p className="text-3xl font-medium tracking-[-0.04em] text-black/35 sm:text-5xl">{eyebrow}</p><h2 className="text-5xl font-semibold tracking-[-0.06em] sm:text-8xl">{heading}</h2><p className="mt-6 max-w-xl text-lg leading-relaxed text-black/55">{copy}</p></Reveal>)}</div>
    </div>
    <div className="mx-auto max-w-[1500px]"><SectionCue label="studio in numbers" /></div>
  </section>;
}
