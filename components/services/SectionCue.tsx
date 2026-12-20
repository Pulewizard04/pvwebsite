"use client";

import { motion } from "framer-motion";

export default function SectionCue({ label, dark = false }: { label: string; dark?: boolean }) {
  return <div className={`mt-14 flex items-center gap-4 border-t pt-5 ${dark ? "border-white/10 text-white/35" : "border-black/10 text-black/35"}`}>
    <span className="text-[9px] font-bold uppercase tracking-[.22em]">Next · {label}</span>
    <span className={`h-px flex-1 ${dark ? "bg-white/10" : "bg-black/10"}`} />
    <motion.span aria-hidden className="text-lg" animate={{ y: [0, 4, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}>↓</motion.span>
  </div>;
}
