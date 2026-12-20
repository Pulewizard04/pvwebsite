"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";

const links = [
  { label: "Pule In General", href: "/" },
  { label: "What I do", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Let’s talk", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-20 sm:pt-0">
      <nav aria-label="Main navigation" className="relative mx-auto grid max-w-[1440px] grid-cols-[auto_1fr] items-center px-2 py-1 text-white sm:px-0">
        <Logo className="h-12 w-32 sm:w-auto sm:h-44 border-0" />
        <div className="relative justify-self-end sm:absolute sm:left-1/2 sm:-translate-x-1/2">
          <button
            type="button"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="main-navigation-links"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#121212]/60 text-white shadow-xl shadow-black/15 backdrop-blur-xl sm:hidden"
          >
            <span className="sr-only">{isMobileMenuOpen ? "Close menu" : "Open menu"}</span>
            <span className="flex w-5 flex-col gap-1.5" aria-hidden="true">
              <span className={`h-0.5 w-full rounded-full bg-current transition-transform ${isMobileMenuOpen ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`h-0.5 w-full rounded-full bg-current transition-opacity ${isMobileMenuOpen ? "opacity-0" : ""}`} />
              <span className={`h-0.5 w-full rounded-full bg-current transition-transform ${isMobileMenuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
            </span>
          </button>
          <div id="main-navigation-links" className={`${isMobileMenuOpen ? "flex" : "hidden"} absolute right-0 top-14 min-w-52 flex-col rounded-2xl bg-[#121212]/90 p-2 shadow-xl shadow-black/20 backdrop-blur-xl sm:static sm:flex sm:min-w-0 sm:flex-row sm:items-center sm:gap-0.5 sm:rounded-full sm:bg-[#121212]/60 sm:p-1.5 sm:shadow-black/15 sm:gap-1 sm:p-2`}>
          {links.map(({ label, href }) => {
            const active = isActive(href);
            return <Link key={href} href={href} aria-current={active ? "page" : undefined} onClick={() => setIsMobileMenuOpen(false)} className={`relative rounded-xl px-4 py-3 text-sm transition duration-300 sm:rounded-full sm:px-4 sm:py-3 sm:text-sm ${active ? "font-semibold text-[#09D35F]" : "font-semibold text-white/75 hover:text-white"}`}>
              {label}
            </Link>;
          })}
          </div>
        </div>
      </nav>
    </header>
  );
}
