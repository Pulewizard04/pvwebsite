import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import HeroVideoBackground from "@/components/common/HeroVideoBackground";

const stats = [["50+", "projects delivered"], ["4+", "years in practice"], ["12+", "brands shaped"]];

export default function PortfolioHero() {
  return <section aria-labelledby="portfolio-hero-title" className="relative isolate flex min-h-[88svh] items-center justify-center overflow-hidden bg-[#050806] px-5 pb-14 pt-32 text-center text-white sm:px-8 sm:pb-16 sm:pt-36">
    <HeroVideoBackground video={2} />
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(9,211,95,.1),transparent_55%)]" />
    <div className="relative mx-auto flex w-full max-w-[1200px] flex-col items-center">
      <p className="mb-8 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.24em] text-[#09D35F] sm:mb-10"><span className="h-px w-8 bg-[#09D35F]" />Pule Joshua / Selected work / 2023—2026<span className="h-px w-8 bg-[#09D35F]" /></p>
      <h1 id="portfolio-hero-title" className="max-w-6xl text-[clamp(3.5rem,9vw,8.5rem)] font-semibold leading-[.87] tracking-[-.075em]">A point of view,<br className="hidden sm:block" /> made visible<span className="text-[#09D35F]">.</span></h1>
      <p className="mt-7 max-w-2xl text-sm leading-7 text-white/65 sm:mt-9 sm:text-lg">A living collection of identities, digital experiences, motion, and ideas made with feeling.</p>
      <div className="mt-9 flex flex-wrap justify-center gap-3"><a href="#art-exhibition" className="group inline-flex items-center gap-3 rounded-full bg-[#09D35F] px-6 py-3.5 text-xs font-bold uppercase tracking-[.12em] text-black transition hover:bg-white">Enter the exhibition <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" /></a><Link href="/contact" className="inline-flex items-center gap-3 rounded-full border border-white/25 px-6 py-3.5 text-xs font-bold uppercase tracking-[.12em] transition hover:border-white hover:bg-white/10">Make something together <ArrowUpRight className="h-4 w-4" /></Link></div>
      <div className="mt-16 grid w-full max-w-3xl grid-cols-3 border-y border-white/15 sm:mt-20">{stats.map(([value, label]) => <div key={label} className="px-2 py-5 sm:py-6"><p className="text-2xl font-semibold tracking-[-.05em] sm:text-4xl">{value}</p><p className="mt-2 text-[8px] font-bold uppercase tracking-[.15em] text-white/45 sm:text-[10px]">{label}</p></div>)}</div>
    </div>
  </section>;
}
