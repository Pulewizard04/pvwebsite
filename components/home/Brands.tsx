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
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 sm:grid-cols-3 lg:grid-cols-6">
          {brands.map(({ name, icon: Icon }, index) => <div key={name} className="group flex min-h-28 items-center gap-3 bg-[#f2f1ed] px-4 py-5 transition hover:bg-white sm:min-h-32 sm:flex-col sm:justify-center sm:gap-2"><Icon className="h-6 w-6 shrink-0 text-black/45 transition group-hover:text-[#134000]" strokeWidth={1.5} aria-hidden="true" /><div className="sm:text-center"><p className="text-[9px] font-bold uppercase tracking-[.16em] text-black/75">{name}</p><p className="mt-1 text-[8px] uppercase tracking-[.13em] text-black/30">Logo placeholder / 0{index + 1}</p></div></div>)}
        </div>
      </div>
    </section>
  );
}
