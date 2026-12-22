"use client";

import { ArrowLeft, ArrowRight, MoveUpRight, X } from "lucide-react";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import type { WheelEvent } from "react";

const pieces = [
  { title: "Chromatic study 01", color: "#d5ff36", note: "Colour / form", story: "One bright shape refused to stay in the corner. The whole drawing grew around its little rebellion." },
  { title: "Chromatic study 02", color: "#fe654b", note: "Energy / contrast", story: "A quick mark became a longer conversation between heat, space, and the line that almost got away." },
  { title: "Chromatic study 03", color: "#8a79ff", note: "Rhythm / space", story: "These forms are taking the scenic route, circling each other until the quiet centre appears." },
  { title: "Chromatic study 04", color: "#f2bd45", note: "Light / tone", story: "A small study in golden-hour thinking: soft edges, long shadows, and nowhere urgent to be." },
  { title: "Chromatic study 05", color: "#48c9b0", note: "Shape / feeling", story: "A handful of loose shapes found a rhythm and decided they were better off staying together." },
  { title: "Chromatic study 06", color: "#e998c8", note: "Play / texture", story: "Made for the joy of making: a little wonky, a little tender, and proudly not over-planned." },
  { title: "Chromatic study 07", color: "#587bea", note: "Motion / pause", story: "A drawing about the second between moving and stopping, when everything is still possible." },
];

export default function PortfolioIntro() {
  const railRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [selectedPiece, setSelectedPiece] = useState<number | null>(null);
  const onWheel = (event: WheelEvent<HTMLDivElement>) => {
    const rail = railRef.current;
    if (!rail) return;
    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) event.preventDefault();
    setPaused(true);
    rail.scrollLeft += Math.abs(event.deltaY) > Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
    window.setTimeout(() => setPaused(false), 900);
  };
  const nudge = (direction: -1 | 1) => railRef.current?.scrollBy({ left: direction * 360, behavior: "smooth" });

  return <section id="art-exhibition" className="overflow-hidden bg-[#f1f1ed] py-20 text-black sm:py-28 lg:py-36">
    <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
      <div className="grid gap-8 lg:grid-cols-[1fr_.7fr] lg:items-end"><div><p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#134000]">[ Open studio / colour experiments ]</p><h2 className="mt-5 max-w-4xl text-5xl font-semibold leading-[.88] tracking-[-.07em] sm:text-8xl">Art is where<br />the spark starts<span className="text-[#09D35F]">.</span></h2></div><div className="lg:pb-2"><p className="max-w-xl text-sm leading-7 text-black/60 sm:text-base">A little room for play. I use personal art and visual experiments to follow a feeling, test a shape, and find the unexpected idea hiding between the lines.</p><div className="mt-6 flex items-center gap-2"><button type="button" aria-label="Scroll exhibition left" onClick={() => nudge(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-black/15 transition hover:bg-black hover:text-white"><ArrowLeft className="h-4 w-4" /></button><button type="button" aria-label="Scroll exhibition right" onClick={() => nudge(1)} className="grid h-11 w-11 place-items-center rounded-full border border-black/15 transition hover:bg-black hover:text-white"><ArrowRight className="h-4 w-4" /></button><span className="ml-2 text-[9px] font-bold uppercase tracking-[.18em] text-black/35">A moving wall of ideas</span></div></div></div>
    </div>
    <div ref={railRef} onWheel={onWheel} onTouchStart={() => setPaused(true)} onTouchEnd={() => window.setTimeout(() => setPaused(false), 900)} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className={`art-rail mt-12 overflow-x-auto sm:mt-16 ${paused || selectedPiece !== null ? "art-rail-paused" : ""}`} aria-label="Horizontal art exhibition">
      <div className="art-track">{[0, 1].map((group) => <div key={group} className="art-group" aria-hidden={group === 1}>{pieces.map((piece, index) => { const isOpen = group === 0 && selectedPiece === index; return <motion.article layout key={`${group}-${piece.title}`} animate={{ width: isOpen ? 720 : 320 }} transition={{ type: "spring", stiffness: 230, damping: 28 }} className={`art-piece ${isOpen ? "art-piece-open" : ""}`} style={{ maxWidth: "82vw" }}><div className="art-piece-inner"><button type="button" aria-label={`${isOpen ? "Close" : "Open"} ${piece.title}`} aria-expanded={isOpen} tabIndex={group === 0 ? 0 : -1} onClick={() => { if (group === 0) setSelectedPiece(isOpen ? null : index); }} className="art-piece-color" style={{ backgroundColor: piece.color }}><span className="absolute left-5 top-5 text-[9px] font-bold uppercase tracking-[.2em] text-black/45">PV / {String(index + 1).padStart(2, "0")}</span>{isOpen ? <X className="absolute bottom-5 right-5 h-5 w-5 text-black/50" /> : <MoveUpRight className="absolute bottom-5 right-5 h-5 w-5 text-black/45" />}</button>{isOpen && <motion.div initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} className="art-piece-story"><p className="text-[9px] font-bold uppercase tracking-[.2em] text-black/40">A note from the sketchbook / 0{index + 1}</p><h3 className="mt-5 text-2xl font-semibold leading-[.95] tracking-[-.05em]">{piece.title}</h3><p className="mt-4 text-sm leading-relaxed text-black/60">{piece.story}</p><p className="mt-7 text-[9px] font-bold uppercase tracking-[.15em] text-black/35">{piece.note}</p></motion.div>}</div><div className="flex items-end justify-between gap-4 px-1 pt-4"><div><h3 className="text-sm font-semibold tracking-tight">{piece.title}</h3><p className="mt-1 text-[9px] font-bold uppercase tracking-[.14em] text-black/40">{piece.note}</p></div><span className="text-[9px] font-bold text-black/30">0{index + 1}</span></div></motion.article>; })}</div>)}</div>
    </div>
    <div className="mx-auto mt-9 flex max-w-[1500px] items-center gap-3 px-5 text-[9px] font-bold uppercase tracking-[.2em] text-black/35 sm:px-8 lg:px-12"><span className="h-px w-8 bg-[#09D35F]" /> Select a drawing to open the story beside it <span className="ml-auto">Personal work / in progress</span></div>
  </section>;
}
