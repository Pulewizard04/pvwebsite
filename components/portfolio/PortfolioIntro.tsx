import { Reveal } from "./Primitives";

export default function PortfolioIntro() {
  return (
    <section className="bg-[#f3f3ef] px-5 py-24 text-black sm:px-8 sm:py-32 lg:px-12">
      <div className="mx-auto max-w-[1500px]">
        <Reveal className="grid gap-6 lg:grid-cols-[1fr_.9fr]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#1a1a1a]">[ Portfolio overview ]</p>
            <h2 className="mt-5 text-5xl font-semibold tracking-[-.06em] sm:text-8xl">Work built to move brands, products and people.</h2>
          </div>
          <p className="max-w-2xl text-sm leading-relaxed text-black/65">A curated selection of work in brand identity, digital product design and visual storytelling. These case studies show how strategy, systems and craft come together to create more confident, memorable experiences.</p>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          <article className="rounded-3xl border border-black/10 bg-white p-8 shadow-xl shadow-black/5">
            <p className="text-[10px] font-bold uppercase tracking-[.24em] text-black/40">Strategic impact</p>
            <h3 className="mt-6 text-3xl font-semibold tracking-[-.04em]">Clear direction that feels purposeful at every touchpoint.</h3>
            <p className="mt-6 text-sm leading-relaxed text-black/60">Each project is shaped around a real challenge—building trust, simplifying complexity or creating a stronger visual voice.</p>
          </article>

          <article className="rounded-3xl border border-black/10 bg-white p-8 shadow-xl shadow-black/5">
            <p className="text-[10px] font-bold uppercase tracking-[.24em] text-black/40">Collaborative rhythm</p>
            <h3 className="mt-6 text-3xl font-semibold tracking-[-.04em]">Work that is designed, reviewed and refined with care.</h3>
            <p className="mt-6 text-sm leading-relaxed text-black/60">From discovery to delivery, every detail is treated as part of a larger system—across identity, digital and brand experience.</p>
          </article>

          <article className="rounded-3xl border border-black/10 bg-white p-8 shadow-xl shadow-black/5">
            <p className="text-[10px] font-bold uppercase tracking-[.24em] text-black/40">Lasting results</p>
            <h3 className="mt-6 text-3xl font-semibold tracking-[-.04em]">Built for growth, not just a single moment.</h3>
            <p className="mt-6 text-sm leading-relaxed text-black/60">The work here is designed to evolve with your story—flexible, recognisable and ready for what comes next.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
