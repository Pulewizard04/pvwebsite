import Link from "next/link";
import { ArrowUpRight, Award, BriefcaseBusiness, GraduationCap } from "lucide-react";
import HeroVideoBackground from "@/components/common/HeroVideoBackground";

const achievements = [
  { icon: BriefcaseBusiness, title: "3 years", detail: "Design experience" },
  { icon: GraduationCap, title: "Graphic design", detail: "Graduate" },
  { icon: Award, title: "50+ projects", detail: "Delivered with care" },
];

export default function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[84svh] items-center overflow-hidden bg-[#050806] pb-16 pt-32 text-white sm:min-h-[88svh] sm:pb-20 sm:pt-36">
      <HeroVideoBackground video={1} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,.11)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.11)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_82%)]" />
      <div className="relative mx-auto grid w-full max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-[1.2fr_.6fr] lg:items-end lg:gap-20 lg:px-12">
        <div>
          <p className="mb-8 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.24em] text-white/65 sm:mb-10 sm:text-xs"><span className="h-2 w-2 rounded-full bg-[#09D35F] shadow-[0_0_16px_#09D35F]" />Seasoned graphic designer</p>
          <h1 className="max-w-4xl text-[clamp(3.25rem,7.5vw,7.25rem)] font-semibold leading-[.92] tracking-[-.065em]">Enabling businesses visually.</h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-white/70 sm:mt-8 sm:text-lg">I build the bridge between business goals and visual representation, translating one into the other.</p>
          <div className="mt-8 flex flex-wrap gap-3 sm:mt-10">
            <Link href="/portfolio" className="group inline-flex items-center gap-3 rounded-full bg-[#09D35F] px-6 py-3.5 text-sm font-semibold text-black transition hover:bg-white">My work <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Link>
            <Link href="/contact" className="inline-flex items-center gap-3 rounded-full border border-white/30 bg-black/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white hover:bg-white/10">I&apos;m here for a project <BriefcaseBusiness className="h-4 w-4" /></Link>
          </div>
        </div>
        <aside className="hidden border-l border-white/20 pl-6 text-white/75 lg:block" aria-label="Experience and achievements">
          <p className="mb-5 text-[10px] font-bold uppercase tracking-[.2em] text-white/40">A little about me</p>
          <div className="space-y-5">
            {achievements.map(({ icon: Icon, title, detail }) => <div key={title} className="flex items-start gap-3"><span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 bg-white/[.04] text-[#09D35F]"><Icon className="h-4 w-4" aria-hidden="true" /></span><div><p className="text-sm font-semibold text-white">{title}</p><p className="mt-1 text-xs text-white/50">{detail}</p></div></div>)}
          </div>
        </aside>
      </div>
    </section>
  );
}
