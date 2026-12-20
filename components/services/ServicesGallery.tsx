"use client";

import { motion } from "framer-motion";

const services = [
  { number: "01", title: "Brand Identity", copy: "Distinctive identities with enough structure to grow and enough character to stay recognisable.", bg: "bg-[#09D35F] text-white", mark: "BÂ®" },
  { number: "02", title: "Web Design", copy: "Editorial, responsive websites that turn browsing into a deliberate, memorable experience.", bg: "bg-[#171717] text-white", mark: "WWW" },
  { number: "03", title: "UI/UX Design", copy: "Interfaces where usefulness and expression live comfortably in the same system.", bg: "bg-[#e8e5de] text-black", mark: "UX" },
  { number: "04", title: "Creative Direction", copy: "One strong visual point of view that gives every output confidence and coherence.", bg: "bg-white text-black", mark: "CD" },
  { number: "05", title: "Motion Graphics", copy: "Movement with rhythm and restraint, designed to give the brand a pulse.", bg: "bg-[#134000] text-black", mark: "â¶" },
  { number: "06", title: "Content Creation", copy: "Art-directed content that holds attention without asking your brand to shout.", bg: "bg-[#202020] text-white", mark: "CC" },
  { number: "07", title: "Social Media Design", copy: "Flexible social systems built for pace, consistency and cultural relevance.", bg: "bg-[#d7d3ca] text-black", mark: "@" },
  { number: "08", title: "Visual Systems", copy: "A living design language that keeps every touchpoint connected as the brand evolves.", bg: "bg-white text-black", mark: "â" },
];

function ServicePanel({ service }: { service: (typeof services)[number] }) {
  return <motion.article initial={false} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .2 }} whileHover={{ scale: .985 }} transition={{ duration: .6 }} className={`group relative flex h-[72vh] min-h-[520px] w-[88vw] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-3xl p-7 sm:w-[72vw] sm:p-10 lg:h-[76vh] lg:w-[78vw] lg:p-14 xl:w-[70vw] xl:p-16 ${service.bg}`}>
    <div className="relative z-10 flex items-start justify-between"><span className="text-xs font-bold tracking-[.2em] opacity-45">/ {service.number}</span><span className="h-3 w-3 rounded-full border border-current opacity-40 transition group-hover:bg-current" /></div>
    <div aria-hidden className="absolute inset-0 grid place-items-center overflow-hidden"><motion.span className="select-none text-[clamp(9rem,27vw,29rem)] font-black tracking-[-.12em] opacity-[.09]" whileHover={{ rotate: -4, scale: 1.08 }} transition={{ duration: .7, ease: [0.22, 1, 0.36, 1] }}>{service.mark}</motion.span><div className="absolute h-[68%] w-[38%] rotate-12 rounded-full border border-current opacity-10 transition-transform duration-700 group-hover:-rotate-6" /></div>
    <div className="relative z-10 grid gap-6 lg:grid-cols-[1.3fr_.7fr] lg:items-end"><h3 className="max-w-4xl text-[clamp(3rem,7vw,7rem)] font-semibold leading-[.88] tracking-[-.065em]">{service.title}</h3><p className="max-w-sm text-sm leading-relaxed opacity-55 sm:text-base">{service.copy}</p></div>
  </motion.article>;
}

export default function ServicesGallery() {
  return <section id="services-gallery" className="bg-black py-24 text-white sm:py-32">
    <motion.div initial={false} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, amount: .5 }} transition={{ duration: .75 }} className="mb-10 flex items-end justify-between gap-8 px-5 sm:px-8 lg:px-12"><div><p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#09D35F]">[ The collection ]</p><h2 className="mt-4 text-5xl font-semibold tracking-[-.06em] sm:text-7xl">Eight ways in.</h2></div><p className="hidden max-w-xs text-right text-sm leading-relaxed text-white/40 sm:block">Drag or swipe through the studio disciplines. The page keeps its natural scrollâexplore at your own pace. â</p></motion.div>
    <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-7 sm:px-8 lg:px-12">{services.map((service) => <ServicePanel key={service.number} service={service} />)}</div>
    <div className="mx-5 mt-4 flex items-center gap-4 sm:mx-8 lg:mx-12"><span className="text-[10px] font-bold uppercase tracking-[.2em] text-white/35">01</span><div className="h-px flex-1 bg-white/15"><div className="h-px w-1/4 bg-[#09D35F]" /></div><span className="text-[10px] font-bold uppercase tracking-[.2em] text-white/35">08</span></div>
  </section>;
}

