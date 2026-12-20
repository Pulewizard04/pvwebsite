"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import type { ReactNode } from "react";

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: .25 });
  return <motion.div aria-hidden className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#09D35F]" style={{ scaleX }} />;
}

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return <motion.div className={className} initial={false} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, amount: .25 }} transition={{ duration: .8, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

export function SectionCue({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <div className={`mt-14 flex items-center gap-4 border-t pt-5 text-[9px] font-bold uppercase tracking-[.2em] ${dark ? "border-white/10 text-white/35" : "border-black/10 text-black/35"}`}><span>{children}</span><span className={`h-px flex-1 ${dark ? "bg-white/10" : "bg-black/10"}`} /><motion.span animate={{ x: [0, 5, 0] }} transition={{ duration: 2, repeat: Infinity }}>→</motion.span></div>;
}

export function Artwork({ variant, className = "" }: { variant: number; className?: string }) {
  const marks = ["MØ", "N/F", "01", "KAI", "S—B", "PULSE", "AURA"];
  return <div className={`relative isolate overflow-hidden ${className}`}>
    <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(currentColor_1px,transparent_1px),linear-gradient(90deg,currentColor_1px,transparent_1px)] [background-size:48px_48px]" />
    <motion.div aria-hidden className="absolute left-[12%] top-[12%] h-[65%] w-[38%] rounded-full border border-current opacity-20" whileHover={{ rotate: 12, scale: 1.08 }} transition={{ duration: .8 }} />
    <motion.span aria-hidden className="absolute inset-0 grid place-items-center text-[clamp(5rem,14vw,15rem)] font-black tracking-[-.12em] opacity-80" whileHover={{ scale: 1.06, rotate: variant % 2 ? 2 : -2 }} transition={{ duration: .7 }}>{marks[variant % marks.length]}</motion.span>
    <span className="absolute bottom-5 right-5 text-[9px] font-bold uppercase tracking-[.22em] opacity-45">PV / 0{variant + 1}</span>
  </div>;
}
