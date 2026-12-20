import Link from "next/link";
import { brand } from "@/constants/brand";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black px-5 pb-8 pt-12 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-10 pb-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div><Logo className="h-9 w-auto" /><p className="mt-4 max-w-xs text-sm leading-relaxed text-white/45">Independent creative studio building identities and experiences with nerve.</p></div>
          <div><p className="mb-4 text-xs font-bold uppercase tracking-widest text-white/35">Explore</p><div className="grid grid-cols-2 gap-2 text-sm">{["About", "Services", "Portfolio", "Process", "Blog", "Pricing"].map((item) => <Link key={item} href={`/${item.toLowerCase()}`} className="text-white/65 transition hover:text-[#09D35F]">{item}</Link>)}</div></div>
          <div><p className="mb-4 text-xs font-bold uppercase tracking-widest text-white/35">Find us</p><div className="flex flex-col gap-2 text-sm text-white/65"><a href={`mailto:${brand.email}`} className="transition hover:text-[#09D35F]">${brand.email}</a><span>{brand.locationStatement}</span><div className="mt-3 flex gap-4"><a href="#" className="hover:text-[#09D35F]">Instagram</a><a href="#" className="hover:text-[#09D35F]">LinkedIn</a></div></div></div>
        </div>
        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between"><p>© 2026 Pule Visuals. All rights reserved.</p><p>Make it clear. Make it matter.</p></div>
      </div>
    </footer>
  );
}
