import Link from "next/link";
import { ArrowDown, ArrowUpRight, Award, BriefcaseBusiness, GraduationCap } from "lucide-react";
import HeroVideoBackground from "@/components/common/HeroVideoBackground";

const achievements = [
  { icon: BriefcaseBusiness, title: "3 years", detail: "Design experience" },
  { icon: GraduationCap, title: "Graphic design", detail: "Graduate" },
  { icon: Award, title: "50+ projects", detail: "Delivered with care" },
];

export default function Hero() {
  return <section id="home" className="relative isolate flex min-h-[84svh] items-center justify-center overflow-hidden bg-[#050806] px-5 pb-16 pt-32 text-center text-white sm:min-h-[88svh] sm:px-8 sm:pb-20 sm:pt-36">
    <HeroVideoBackground video={1} />
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,.11)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.11)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_82%)]" />
    <div className="relative mx-auto flex w-full max-w-[1200px] flex-col items-center">
      <p className="mb-8 flex items-center justify-center gap-3 text-[10px] font-semibold uppercase tracking-[.24em] text-white/65 sm:mb-10 sm:text-xs"><span className="h-2 w-2 rounded-full bg-[#09D35F] shadow-[0_0_16px_#09D35F]" />Seasoned graphic designer</p>
      <h1 className="max-w-6xl text-[clamp(3.25rem,7.5vw,7.25rem)] font-semibold leading-[.92] tracking-[-.065em]">Enabling businesses visually.</h1>
      <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-white/70 sm:mt-8 sm:text-lg">I build the bridge between business goals and visual representation, translating one into the other.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-10"><Link href="/portfolio" className="group inline-flex items-center gap-3 rounded-full bg-[#09D35F] px-6 py-3.5 text-sm font-semibold text-black transition hover:bg-white">My work <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Link><Link href="/contact" className="inline-flex items-center gap-3 rounded-full border border-white/30 bg-black/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white hover:bg-white/10">I&apos;m here for a project <BriefcaseBusiness className="h-4 w-4" /></Link></div>
      <div className="mt-14 grid w-full max-w-4xl grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">{achievements.map(({ icon: Icon, title, detail }) => <div key={title} className="flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-left backdrop-blur-sm"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 text-[#09D35F]"><Icon className="h-4 w-4" aria-hidden="true" /></span><div><p className="text-xs font-semibold text-white">{title}</p><p className="mt-1 text-[9px] text-white/50">{detail}</p></div></div>)}</div>
    </div>
    <Link href="#services" className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[9px] font-bold uppercase tracking-[.24em] text-white/45 transition hover:text-white sm:flex">Scroll to dive in<span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 transition group-hover:border-[#09D35F] group-hover:text-[#09D35F]"><ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" /></span></Link>
  </section>;
}
