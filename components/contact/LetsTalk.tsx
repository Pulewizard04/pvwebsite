"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { brand } from "@/constants/brand";
import { socialProfiles } from "@/data/socials";

export default function LetsTalk() {
  return (
    <main className="min-h-screen bg-black px-5 py-28 text-white sm:px-8 lg:px-12">
      <section className="mx-auto flex min-h-[70svh] max-w-6xl flex-col items-center justify-center text-center">
        <p className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-[#09D35F]"><Mail className="h-4 w-4" /> Get in touch</p>
        <h1 className="mx-auto mt-6 max-w-4xl text-5xl font-semibold tracking-[-.06em] sm:text-7xl">Let&apos;s create something that lasts.</h1>
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-white/65">Tell me about your project, your goals, and what you would like to build together.</p>

        <div className="mt-12 grid gap-3 sm:grid-cols-2">
          <a className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[.03] p-5 transition hover:border-[#09D35F]/60 hover:bg-white/[.06]" href={`mailto:${brand.email}`}><span className="grid h-10 w-10 place-items-center rounded-full bg-[#09D35F]/10 text-[#09D35F]"><Mail className="h-4 w-4" /></span><span><span className="block text-[9px] font-bold uppercase tracking-[.16em] text-white/40">Email</span><span className="mt-1 block text-sm font-medium">{brand.email}</span></span><ArrowUpRight className="ml-auto h-4 w-4 text-white/35 transition group-hover:text-[#09D35F]" /></a>
          <div className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[.03] p-5"><span className="grid h-10 w-10 place-items-center rounded-full bg-[#09D35F]/10 text-[#09D35F]"><MapPin className="h-4 w-4" /></span><span><span className="block text-[9px] font-bold uppercase tracking-[.16em] text-white/40">Based in</span><span className="mt-1 block text-sm font-medium">{brand.locationStatement}</span></span></div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8">
          <div className="mb-6 flex items-end justify-between gap-4"><div><p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#09D35F]">Elsewhere online</p><h2 className="mt-2 text-2xl font-semibold tracking-tight">Find me on</h2></div><p className="text-[10px] text-white/35">Profile URLs can be added in data/socials.ts</p></div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {socialProfiles.map(({ name, href, Icon }) => {
              const content = <><span className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[.04] text-white/70 transition group-hover:border-[#09D35F]/40 group-hover:bg-[#09D35F]/10 group-hover:text-[#09D35F]"><Icon className="h-[18px] w-[18px]" aria-hidden="true" /></span><span className="min-w-0"><span className="block text-sm font-semibold text-white">{name}</span><span className="mt-1 block text-[10px] text-white/40">{href ? "Open profile" : "Profile link to add"}</span></span>{href && <ArrowUpRight className="ml-auto h-4 w-4 text-white/30 transition group-hover:text-[#09D35F]" />}</>;
              return href ? <a key={name} href={href} target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.025] p-4 transition hover:border-[#09D35F]/40 hover:bg-white/[.05]">{content}</a> : <div key={name} aria-disabled="true" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.025] p-4">{content}</div>;
            })}
          </div>
        </div>
        <Link href="/" className="mt-12 inline-flex items-center gap-2 rounded-full bg-[#09D35F] px-5 py-3 text-sm font-semibold text-black transition hover:bg-white"><ArrowLeft className="h-4 w-4" /> Back home</Link>
      </section>
    </main>
  );
}
