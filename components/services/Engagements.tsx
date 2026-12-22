"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Star } from "lucide-react";
import { engagements } from "@/data/services";
import Reveal from "./Reveal";

export default function Engagements() {
  return (
    <section className="bg-[#f3f3ef] px-5 pb-24 text-black sm:px-8 sm:pb-32 lg:px-12">
      <div className="mx-auto max-w-[1440px] border-t border-black/15 pt-20 sm:pt-28">
        <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.24em]">[ Ways to work together ]</p>
            <h2 className="mt-5 max-w-2xl text-5xl font-semibold leading-[.95] tracking-[-.06em] sm:text-7xl">Support that fits where you are.</h2>
          </div>
          <p className="max-w-lg text-lg leading-relaxed text-black/55 lg:justify-self-end">Whether you need someone to run your social media every month or a single strong identity to launch with, there is a simple way to start.</p>
        </Reveal>

        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {engagements.map(({ icon: Icon, title, copy, items, featured }, index) => (
            <motion.article key={title} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.75, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }} whileHover={{ y: -8 }} className={`relative flex flex-col overflow-hidden rounded-[2rem] p-7 sm:p-9 ${featured ? "bg-[#050806] text-white shadow-2xl shadow-black/20" : "border border-black/10 bg-white"}`}>
              {featured && <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#09D35F]/25 blur-[80px]" />}
              <div className="relative flex items-start justify-between">
                <span className={`grid h-14 w-14 place-items-center rounded-2xl ${featured ? "bg-[#09D35F] text-black" : "bg-[#134000] text-[#09D35F]"}`}><Icon className="h-6 w-6" aria-hidden="true" /></span>
                {featured && <span className="flex items-center gap-1.5 rounded-full border border-[#09D35F]/40 bg-[#09D35F]/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.14em] text-[#09D35F]"><Star className="h-3 w-3 fill-current" aria-hidden="true" />Most popular</span>}
              </div>
              <h3 className="relative mt-10 text-3xl font-semibold tracking-[-.045em]">{title}</h3>
              <p className={`relative mt-4 leading-relaxed ${featured ? "text-white/60" : "text-black/55"}`}>{copy}</p>
              <ul className={`relative mt-8 space-y-3 border-t pt-6 ${featured ? "border-white/10" : "border-black/10"}`}>
                {items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-medium">
                    <span className={`grid h-6 w-6 place-items-center rounded-full ${featured ? "bg-[#09D35F]/15 text-[#09D35F]" : "bg-[#09D35F]/20 text-[#134000]"}`}><Check className="h-3.5 w-3.5" aria-hidden="true" /></span>{item}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className={`group relative mt-10 inline-flex w-fit items-center gap-2 rounded-full px-5 py-3 text-xs font-bold transition ${featured ? "bg-[#09D35F] text-black hover:bg-white" : "border border-black/15 hover:border-black hover:bg-black hover:text-white"}`}>Let&apos;s talk <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" /></Link>
            </motion.article>
          ))}
        </div>

        <p className="mt-8 text-sm text-black/50">Every project is quoted to its scope. <Link href="/pricing" className="font-semibold text-black underline decoration-[#09D35F] decoration-2 underline-offset-4 transition hover:text-[#134000]">See starting prices</Link></p>
      </div>
    </section>
  );
}
