import Link from "next/link";

export default function CTA() {
  return (
    <section className="overflow-hidden bg-black px-5 py-24 text-white sm:px-8 sm:py-32 lg:px-12">
      <div className="mx-auto max-w-[1440px] text-center">
        <p className="mb-8 text-s font-reguar uppercase tracking-[0.22em] text-[#09D35F]">Have something in mind?</p>
        <h2 className="mx-auto max-w-6xl text-[clamp(3.5rem,10vw,9rem)] font-regular uppercase leading-[.9] tracking-[-0.075em]">Let&apos;s make it unforgettable.</h2>
        <Link href="/contact" className="group mt-12 inline-flex items-center gap-5 rounded-full bg-[#09D35F] px-7 py-4 text-sm font-regular text-black transition duration-300 hover:scale-105 hover:bg-[#134000] hover:text-black">Start a project <span className="transition-transform group-hover:translate-x-1">↗</span></Link>
      </div>
    </section>
  );
}
