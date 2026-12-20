"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionCue from "./SectionCue";

const steps = [
  ["01", "Discovery", "We listen for what is said, what is missing, and where the real opportunity lives."],
  ["02", "Strategy", "Insight becomes a clear position, a useful brief and a shared definition of success."],
  ["03", "Design", "We explore widely, choose deliberately and shape an expressive visual direction."],
  ["04", "Refinement", "Every interaction, edge and transition is tested until the whole system feels inevitable."],
  ["05", "Delivery", "We launch cleanly, hand over thoughtfully and make sure the work is ready to keep moving."],
];

export default function ProcessJourney() {
  return <section className="overflow-hidden bg-[#f3f3ef] px-5 py-24 text-black sm:px-8 sm:py-36 lg:px-12">
    <div className="mx-auto max-w-[1400px]"><Reveal><p className="text-[10px] font-bold uppercase tracking-[.24em]">[ The journey ]</p><h2 className="mt-5 max-w-4xl text-5xl font-semibold leading-[.95] tracking-[-.06em] sm:text-8xl">The work never moves in a straight line.</h2></Reveal>
      <div className="relative mx-auto mt-24 max-w-5xl"><motion.div aria-hidden className="absolute bottom-12 left-[23px] top-12 w-px origin-top bg-black/20 md:left-1/2" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, amount: .2 }} transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }} />
        {steps.map(([number, title, copy], index) => <motion.article key={number} initial={false} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .5 }} transition={{ duration: .7 }} className={`group relative mb-20 grid pl-16 md:w-1/2 md:pl-0 ${index % 2 ? "md:ml-auto md:pl-16" : "md:pr-16 md:text-right"}`}><span className={`absolute left-[14px] top-1 grid h-5 w-5 place-items-center rounded-full border border-black/30 bg-[#f3f3ef] transition duration-300 group-hover:scale-150 group-hover:border-[#134000] group-hover:bg-[#134000] hover:text-black md:left-auto ${index % 2 ? "md:-left-[10px]" : "md:-right-[10px]"}`} /><span className="text-xs font-bold text-black/30">{number}</span><h3 className="mt-3 text-4xl font-semibold tracking-[-.04em] sm:text-5xl">{title}</h3><p className={`mt-5 max-w-md leading-relaxed text-black/50 ${index % 2 ? "" : "md:ml-auto"}`}>{copy}</p></motion.article>)}
      </div>
      <SectionCue label="the transformation" />
    </div>
  </section>;
}
