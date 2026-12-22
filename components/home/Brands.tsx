import { Aperture, BadgeCheck, Command, Hexagon, PanelsTopLeft, Sparkles } from "lucide-react";

const brands = [
  { name: "Brand placeholder 01", icon: Aperture },
  { name: "Brand placeholder 02", icon: PanelsTopLeft },
  { name: "Brand placeholder 03", icon: Hexagon },
  { name: "Brand placeholder 04", icon: Sparkles },
  { name: "Brand placeholder 05", icon: BadgeCheck },
  { name: "Brand placeholder 06", icon: Command },
];

export default function Brands() {
  return (
    <section className="bg-[#f2f1ed] px-5 py-16 text-black sm:px-8 sm:py-20 lg:px-12" aria-labelledby="brands-heading">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="mb-3 text-[10px] font-bold uppercase tracking-[.22em] text-[#134000]">Selected collaborations</p><h2 id="brands-heading" className="text-3xl font-semibold tracking-[-.05em] sm:text-4xl">Good company, good work.</h2></div>
          <p className="max-w-sm text-sm leading-relaxed text-black/50">A few of the teams and ideas that have shaped the work so far.</p>
        </div>
        <div className="brand-marquee" aria-label="Selected collaborators">
          <div className="brand-track">{[0, 1].map((group) => <div key={group} className="brand-group" aria-hidden={group === 1}>{[...brands, ...brands].map(({ name, icon: Icon }, index) => <div key={`${group}-${name}-${index}`} className="group flex min-w-[230px] flex-row items-center gap-4 rounded-2xl border border-black/10 bg-[#f2f1ed] px-6 py-5 transition hover:bg-white lg:min-w-[250px]"><Icon className="h-7 w-7 shrink-0 text-black/45 transition group-hover:text-[#134000]" strokeWidth={1.5} aria-hidden="true" /><div className="min-w-0"><p className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[.16em] text-black/75">{name}</p><p className="mt-1 whitespace-nowrap text-[8px] uppercase tracking-[.13em] text-black/30">Partner / 0{(index % brands.length) + 1}</p></div></div>)}</div>)}</div>
        </div>
      </div>
    </section>
  );
}
