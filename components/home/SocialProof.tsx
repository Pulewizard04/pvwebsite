import { ArrowUpRight, Users } from "lucide-react";
import { socialProfiles } from "@/data/socials";

export default function SocialProof() {
  return <section className="relative overflow-hidden bg-[#f2f1ed] px-5 pb-20 text-black sm:px-8 sm:pb-28 lg:px-12" aria-label="Social audience">
    <div className="mx-auto max-w-[1440px] rounded-[2rem] bg-[#09D35F] p-6 sm:p-10 lg:p-14">
      <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div><p className="text-[10px] font-bold uppercase tracking-[.22em] text-black/55">A growing creative community</p><div className="mt-3 flex flex-wrap items-end gap-x-4 gap-y-2"><span className="text-[clamp(4.5rem,12vw,10rem)] font-semibold leading-[.8] tracking-[-.1em]">10k<span className="text-black/35">+</span></span><span className="mb-1 text-xl font-semibold tracking-[-.04em] sm:text-2xl">people in the loop.</span></div><p className="mt-5 max-w-lg text-sm leading-relaxed text-black/60">Creative work and ideas reaching people across my social platforms. Let&apos;s make something worth sharing.</p></div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:w-[390px]">{socialProfiles.map(({ name, Icon }, index) => <div key={name} className={`flex items-center gap-2 rounded-full border border-black/15 bg-black/[.035] px-3 py-2.5 text-[10px] font-bold uppercase tracking-[.1em] ${index === socialProfiles.length - 1 ? "col-span-2 sm:col-span-1" : ""}`}><Icon className="h-4 w-4" />{name}</div>)}</div>
      </div>
      <div className="mt-8 flex items-center justify-between border-t border-black/15 pt-4 text-[9px] font-bold uppercase tracking-[.15em] text-black/40"><span>Across platforms / growing together</span><span>MW · Worldwide</span></div>
    </div>
  </section>;
}
