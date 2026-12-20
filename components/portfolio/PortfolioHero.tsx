import Link from "next/link";
import HeroVideoBackground from "@/components/common/HeroVideoBackground";

const stats = [
  ["50+", "Projects delivered"],
  ["4+", "Years experience"],
  ["100%", "Custom crafted"],
  ["12+", "Brands built"],
];

export default function PortfolioHero() {
  return (
    <section aria-labelledby="portfolio-hero-title" className="relative isolate flex min-h-[84svh] items-center overflow-hidden bg-[#050806] px-5 pb-16 pt-32 text-white sm:min-h-[88svh] sm:px-8 sm:pb-20 sm:pt-36 lg:px-12">
      <HeroVideoBackground video={2} />
      <div className="relative mx-auto w-full max-w-[1440px]">
        <p className="mb-8 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.24em] text-[#09D35F] sm:mb-10"><span className="h-px w-8 bg-[#09D35F]" />Selected work  20232026</p>
        <h1 id="portfolio-hero-title" className="max-w-4xl text-[clamp(3.25rem,7.5vw,7.25rem)] font-semibold leading-[.92] tracking-[-.065em]">Work with a point of view<span className="text-[#09D35F]">.</span></h1>
        <div className="mt-8 flex max-w-4xl flex-col gap-6 border-t border-white/20 pt-6 sm:mt-10 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-xl text-sm leading-6 text-white/65 sm:text-base sm:leading-7">Designing digital experiences, visual identities, and immersive interfaces that move ambitious brands forward.</p>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href="#spotlight" className="group inline-flex items-center rounded-full bg-white px-5 py-3 text-xs font-bold uppercase tracking-[.12em] text-black transition hover:bg-[#09D35F]">View projects <span aria-hidden className="ml-4 transition-transform group-hover:translate-x-1">&#8599;</span></a>
            <Link href="/contact" className="inline-flex items-center rounded-full border border-white/30 px-5 py-3 text-xs font-bold uppercase tracking-[.12em] text-white transition hover:bg-white/10">Let&apos;s talk</Link>
          </div>
        </div>
        <div className="mt-12 grid max-w-4xl grid-cols-2 gap-px border border-white/15 bg-white/15 sm:mt-16 sm:grid-cols-4">
          {stats.map(([value, label]) => <div key={label} className="bg-black/35 px-4 py-4 backdrop-blur-sm sm:px-5"><p className="text-xl font-semibold tracking-tight">{value}</p><p className="mt-1 text-[9px] font-medium uppercase tracking-[.16em] text-white/45">{label}</p></div>)}
        </div>
      </div>
    </section>
  );
}
