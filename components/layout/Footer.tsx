import Link from "next/link";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { brand } from "@/constants/brand";
import { socialProfiles } from "@/data/socials";
import Logo from "./Logo";

export default function Footer() {
  return <footer className="relative isolate overflow-hidden border-t border-white/10 bg-[#050806] px-5 pb-8 pt-14 text-white sm:px-8 lg:px-12">
    <video aria-hidden="true" autoPlay muted loop playsInline preload="metadata" className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-35"><source src="/page-media/hero/video_4.mp4" type="video/mp4" /></video>
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-[#050806]/90 via-[#050806]/80 to-[#134000]/55" />
    <div className="relative z-10 mx-auto max-w-[1440px]">
      <div className="mb-12 flex flex-col gap-5 border-b border-white/10 pb-10 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#09D35F]">Have a good one in mind?</p><h2 className="mt-3 max-w-2xl text-4xl font-semibold leading-[.95] tracking-[-.06em] sm:text-6xl">Let&apos;s make it impossible to scroll past.</h2></div><Link href="/contact" className="group inline-flex w-fit items-center gap-3 rounded-full bg-[#09D35F] px-5 py-3 text-sm font-semibold text-black transition hover:bg-white">Start a project <MoveUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Link></div>
      <div className="grid gap-10 pb-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div><Logo className="h-12 w-auto sm:h-14" /><p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">Independent creative studio building identities and experiences with nerve.</p></div>
        <div><p className="mb-4 text-[10px] font-bold uppercase tracking-widest text-white/40">Explore</p><div className="grid grid-cols-2 gap-3 text-sm">{[{ label: "About", href: "/about" }, { label: "Services", href: "/services" }, { label: "Portfolio", href: "/portfolio" }, { label: "Process", href: "/process" }, { label: "Blog", href: "/blog" }, { label: "Pricing", href: "/pricing" }].map(({ label, href }) => <Link key={label} href={href} className="text-white/65 transition hover:text-[#09D35F]">{label}</Link>)}</div></div>
        <div><p className="mb-4 text-[10px] font-bold uppercase tracking-widest text-white/40">Find me out there</p><div className="flex flex-col gap-2 text-sm text-white/65"><a href={`mailto:${brand.email}`} className="transition hover:text-[#09D35F]">{brand.email}</a><span>{brand.locationStatement}</span></div><div className="mt-5 flex flex-wrap gap-2">{socialProfiles.map(({ name, href, Icon }) => <a key={name} href={href || undefined} aria-label={name} title={name} target={href ? "_blank" : undefined} rel={href ? "noreferrer" : undefined} className={`grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/[.04] transition hover:border-[#09D35F]/60 hover:bg-[#09D35F] hover:text-black ${href ? "" : "cursor-default"}`}><Icon className="h-4 w-4" /></a>)}</div></div>
      </div>
      <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-[10px] text-white/40 sm:flex-row sm:items-center sm:justify-between"><p>© 2026 Pule Visuals. All rights reserved.</p><p className="flex items-center gap-2">Make it clear. Make it matter. <ArrowUpRight className="h-3 w-3 text-[#09D35F]" /></p></div>
    </div>
  </footer>;
}
