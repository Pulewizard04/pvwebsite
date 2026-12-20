import Link from "next/link";
import HeroVideoBackground from "@/components/common/HeroVideoBackground";

export default function ServicesHero() {
  return (
    <section className="relative isolate flex min-h-[84svh] items-center overflow-hidden bg-[#050806] px-5 pb-16 pt-32 text-white sm:min-h-[88svh] sm:px-8 sm:pb-20 sm:pt-36 lg:px-12">
      <HeroVideoBackground video={3} />
      <div className="relative mx-auto w-full max-w-[1440px]">
        <p className="mb-8 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.24em] text-[#09D35F] sm:mb-10"><span className="h-px w-8 bg-[#09D35F]" />The studio offering  2026</p>
        <h1 className="max-w-4xl text-[clamp(3.25rem,7.5vw,7.25rem)] font-semibold leading-[.92] tracking-[-.065em]">We build digital experiences<span className="text-[#09D35F]">.</span></h1>
        <div className="mt-8 flex max-w-4xl flex-col gap-6 border-t border-white/20 pt-6 sm:mt-10 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-xl text-sm leading-6 text-white/65 sm:text-base sm:leading-7">Brand, digital and motion, assembled around the idea and shaped for the people it needs to reach.</p>
          <Link href="#services-gallery" className="group inline-flex w-fit items-center gap-4 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-black transition hover:bg-[#09D35F]">Explore services <span className="transition-transform group-hover:translate-y-1">&#8599;</span></Link>
        </div>
      </div>
    </section>
  );
}
