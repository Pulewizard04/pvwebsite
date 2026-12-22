import Link from "next/link";
import { ArrowDown, ArrowUpRight, BriefcaseBusiness } from "lucide-react";
import HeroVideoBackground from "@/components/common/HeroVideoBackground";
import { services } from "@/data/services";

export default function ServicesHero() {
  return (
    <section className="relative isolate flex min-h-[92svh] items-center overflow-hidden bg-[#050806] px-5 pb-16 pt-32 text-white sm:px-8 sm:pb-20 sm:pt-40 lg:px-12">
      <HeroVideoBackground video={3} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,.11)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.11)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_82%)]" />
      <div className="relative mx-auto grid w-full max-w-[1440px] items-end gap-14 lg:grid-cols-[1.25fr_.75fr]">
        <div>
          <p className="mb-8 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.24em] text-white/65 sm:text-xs"><span className="h-2 w-2 rounded-full bg-[#09D35F] shadow-[0_0_16px_#09D35F]" />Services / Marketing & design for growing brands</p>
          <h1 className="max-w-4xl text-[clamp(3rem,6.6vw,6.5rem)] font-semibold leading-[.92] tracking-[-.065em]">Marketing that looks as good as it works<span className="text-[#09D35F]">.</span></h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">Social media marketing, graphic design and video content for SMEs, small businesses and personal brands. Built to get you noticed, trusted and chosen.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="#offer" className="group inline-flex items-center gap-3 rounded-full bg-[#09D35F] px-6 py-3.5 text-sm font-semibold text-black transition hover:bg-white">Explore services <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" /></Link>
            <Link href="/contact" className="inline-flex items-center gap-3 rounded-full border border-white/30 bg-black/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white hover:bg-white/10">Start a project <BriefcaseBusiness className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
        </div>

        <nav aria-label="Services on this page" className="rounded-[1.75rem] border border-white/10 bg-black/30 p-2 backdrop-blur-xl">
          <p className="px-4 pb-2 pt-3 text-[10px] font-bold uppercase tracking-[.2em] text-white/40">What I offer</p>
          <ul>
            {services.map(({ key, number, icon: Icon, title }) => (
              <li key={key}>
                <Link href={`#${key}`} className="group flex items-center gap-4 rounded-2xl px-3 py-3 transition hover:bg-white/[.06]">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-[#09D35F] transition group-hover:border-[#09D35F] group-hover:bg-[#09D35F] group-hover:text-black"><Icon className="h-4 w-4" aria-hidden="true" /></span>
                  <span className="flex-1">
                    <span className="block text-[9px] font-bold text-white/35">{number}</span>
                    <span className="block text-sm font-semibold text-white">{title}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-white/30 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
