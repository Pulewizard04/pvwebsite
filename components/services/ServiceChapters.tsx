"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CircleCheck } from "lucide-react";
import HeroVideoBackground from "@/components/common/HeroVideoBackground";
import { services, type ServiceKey } from "@/data/services";
import { serviceVisuals } from "./visuals";
import Reveal from "./Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

type Theme = { panel: string; muted: string; subtle: string; line: string; tile: string; accent: string; button: string; grid: string };

const dark: Theme = {
  panel: "bg-[#050806] text-white",
  muted: "text-white/60",
  subtle: "text-white/35",
  line: "border-white/10",
  tile: "border-white/10 bg-white/[.04] text-[#09D35F]",
  accent: "text-[#09D35F]",
  button: "bg-[#09D35F] text-black hover:bg-white",
  grid: "rgba(255,255,255,.12)",
};

const themes: Record<ServiceKey, Theme & { video?: 2 | 4 }> = {
  social: dark,
  design: {
    panel: "bg-[#09D35F] text-black",
    muted: "text-black/65",
    subtle: "text-black/40",
    line: "border-black/15",
    tile: "border-black/10 bg-black/[.07] text-[#134000]",
    accent: "text-[#134000]",
    button: "bg-black text-white hover:bg-[#134000]",
    grid: "rgba(0,0,0,.1)",
  },
  motion: { ...dark, video: 2 },
  campaigns: { ...dark, panel: "bg-[#134000] text-white", tile: "border-white/10 bg-black/20 text-[#09D35F]" },
};

export default function ServiceChapters() {
  return (
    <section id="offer" className="scroll-mt-24 bg-[#f3f3ef] px-3 py-24 sm:px-6 sm:py-32 lg:px-10">
      <Reveal className="mx-auto mb-14 grid max-w-[1440px] gap-6 px-2 sm:px-2 lg:grid-cols-2 lg:items-end">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[.24em] text-black">[ What I offer ]</p>
          <h2 className="mt-5 max-w-3xl text-5xl font-semibold leading-[.95] tracking-[-.06em] text-black sm:text-7xl">Four services. One brand people trust.</h2>
        </div>
        <p className="max-w-lg text-lg leading-relaxed text-black/55 lg:justify-self-end">Start with one or combine them. Each service is built to work on its own and to plug straight into the others as your business grows.</p>
      </Reveal>

      <div className="mx-auto max-w-[1440px] space-y-4 sm:space-y-6">
        {services.map((service, index) => {
          const theme = themes[service.key];
          const Visual = serviceVisuals[service.key];
          const Icon = service.icon;
          const flip = index % 2 === 1;

          return (
            <motion.article id={service.key} key={service.key} initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.9, ease }} className={`relative isolate scroll-mt-24 overflow-hidden rounded-[2rem] sm:rounded-[2.75rem] ${theme.panel}`} aria-labelledby={`${service.key}-title`}>
              {theme.video && <HeroVideoBackground video={theme.video} />}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60 [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" style={{ backgroundImage: `linear-gradient(${theme.grid} 1px, transparent 1px), linear-gradient(90deg, ${theme.grid} 1px, transparent 1px)` }} />
              <span aria-hidden="true" className={`pointer-events-none absolute -bottom-[4vw] select-none text-[24vw] font-black leading-none tracking-[-.1em] opacity-[.05] ${flip ? "-left-4" : "-right-4"}`}>{service.number}</span>

              <div className="relative grid items-center gap-14 p-6 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-16">
                <div className={flip ? "lg:order-2" : ""}>
                  <div className={`flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.22em] ${theme.subtle}`}>
                    <span className={`grid h-11 w-11 place-items-center rounded-2xl border ${theme.tile}`}><Icon className="h-5 w-5" aria-hidden="true" /></span>
                    {service.number} / {service.kicker}
                  </div>
                  <p className={`mt-8 text-sm font-semibold uppercase tracking-[.16em] ${theme.accent}`}>{service.title}</p>
                  <h3 id={`${service.key}-title`} className="mt-3 max-w-xl text-[clamp(2.4rem,4.4vw,4.4rem)] font-semibold leading-[.96] tracking-[-.055em]">{service.headline}</h3>
                  <p className={`mt-6 max-w-xl text-base leading-relaxed sm:text-lg ${theme.muted}`}>{service.pitch}</p>

                  <p className={`mt-10 text-[10px] font-bold uppercase tracking-[.2em] ${theme.subtle}`}>What&apos;s included</p>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {service.includes.map(({ label, icon: ItemIcon }) => (
                      <li key={label} className={`flex items-center gap-3 rounded-2xl border px-3 py-2.5 text-sm font-medium ${theme.line}`}>
                        <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl border ${theme.tile}`}><ItemIcon className="h-3.5 w-3.5" aria-hidden="true" /></span>{label}
                      </li>
                    ))}
                  </ul>

                  <div className={`mt-8 flex flex-col gap-6 border-t pt-6 sm:flex-row sm:items-center sm:justify-between ${theme.line}`}>
                    <p className="flex max-w-sm gap-3 text-sm leading-relaxed"><CircleCheck className={`mt-0.5 h-4 w-4 shrink-0 ${theme.accent}`} aria-hidden="true" /><span><strong className="font-semibold">The result: </strong><span className={theme.muted}>{service.outcome}</span></span></p>
                    <Link href="/contact" className={`group inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-3 text-xs font-bold transition ${theme.button}`}>Get started <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" /></Link>
                  </div>
                </div>

                <div className={`px-2 sm:px-6 ${flip ? "lg:order-1" : ""}`}>
                  <Visual />
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
