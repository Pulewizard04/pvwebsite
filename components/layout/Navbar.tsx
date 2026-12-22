"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";

const links = [
  { label: "Home", href: "/" },
  { label: "What I do", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Let’s talk", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 lg:px-10">
    <nav aria-label="Main navigation" className="relative mx-auto flex h-[68px] max-w-[1440px] items-center justify-between rounded-full border border-white/10 bg-[#080b09]/75 px-4 text-white shadow-2xl shadow-black/15 backdrop-blur-2xl sm:h-[78px] sm:px-6">
      <div className="relative z-[70] flex h-full shrink-0 items-center"><Logo className="h-12 w-auto object-contain sm:h-14" /></div>
      <div className="hidden items-center gap-1 rounded-full border border-white/[.06] bg-black/20 p-1 sm:flex">
        {links.map(({ label, href }) => { const active = isActive(href); return <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`rounded-full px-4 py-2.5 text-xs font-semibold transition duration-300 lg:px-5 ${active ? "bg-white text-black" : "text-white/65 hover:bg-white/10 hover:text-white"}`}>{label}</Link>; })}
      </div>
      <button type="button" aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={isMobileMenuOpen} aria-controls="main-navigation-links" onClick={() => setIsMobileMenuOpen((open) => !open)} className="relative z-[70] grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[.06] sm:hidden">
        <span className="sr-only">{isMobileMenuOpen ? "Close menu" : "Open menu"}</span><span aria-hidden="true" className="flex w-5 flex-col gap-1.5"><span className={`h-0.5 w-full rounded-full bg-current transition-transform ${isMobileMenuOpen ? "translate-y-2 rotate-45" : ""}`} /><span className={`h-0.5 w-full rounded-full bg-current transition-opacity ${isMobileMenuOpen ? "opacity-0" : ""}`} /><span className={`h-0.5 w-full rounded-full bg-current transition-transform ${isMobileMenuOpen ? "-translate-y-2 -rotate-45" : ""}`} /></span>
      </button>
      {isMobileMenuOpen && <button type="button" aria-label="Close navigation menu" onClick={() => setIsMobileMenuOpen(false)} className="fixed inset-0 z-[55] bg-black/55 backdrop-blur-xl sm:hidden" />}
      <div id="main-navigation-links" className={`${isMobileMenuOpen ? "fixed inset-0 z-[60] flex flex-col justify-center px-7 pb-14 pt-24 sm:hidden" : "hidden"} bg-[#0a0d0b]/45 sm:hidden`}>
        {links.map(({ label, href }, index) => <div key={href} className="border-b border-white/15 last:border-b-0"><Link href={href} aria-current={isActive(href) ? "page" : undefined} onClick={() => setIsMobileMenuOpen(false)} className={`group flex items-center justify-between py-5 text-3xl font-semibold tracking-[-.05em] transition ${isActive(href) ? "text-[#09D35F]" : "text-white/75 hover:text-white"}`}><span className="flex items-center gap-4"><span className="text-[9px] font-bold tracking-[.16em] text-white/25">0{index + 1}</span>{label}</span><span className="text-sm text-[#09D35F] opacity-0 transition group-hover:opacity-100">↗</span></Link></div>)}
      </div>
    </nav>
  </header>;
}
