"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";

const links = [
  { label: "Pule In General", href: "/" },
  { label: "What I do", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Let’s talk", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-20 sm:pt-0">
      <nav aria-label="Main navigation" className="relative mx-auto grid max-w-[1440px] grid-cols-[auto_1fr] items-center px-2 py-1 text-white sm:px-0">
        <Logo className="h-12 w-32 sm:w-auto sm:h-44 border-0" />
        <div className="justify-self-end rounded-full bg-[#121212]/60 p-1.5 shadow-xl shadow-black/15 backdrop-blur-xl sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:p-2">
          <div className="flex items-center gap-0.5 sm:gap-1">
          {links.map(({ label, href }) => {
            const active = isActive(href);
            return <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`relative rounded-full px-2.5 py-2.5 text-[11px] transition duration-300 sm:px-4 sm:py-3 sm:text-sm ${active ? "font-semibold text-[#09D35F]" : "font-semibold text-white/75 hover:text-white"}`}>
              {label}
            </Link>;
          })}
          </div>
        </div>
      </nav>
    </header>
  );
}
