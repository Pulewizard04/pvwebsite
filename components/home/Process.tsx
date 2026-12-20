const steps = [
  ["01", "Discover", "We find the sharpest version of the problem through research, conversation and curiosity."],
  ["02", "Define", "We turn insight into a clear creative position, narrative and practical path forward."],
  ["03", "Create", "We design, build and refine the system with you—fast, openly and with intent."],
  ["04", "Launch", "We deliver with care, measure what matters and help the work keep evolving."],
];

export default function Process() {
  return (
    <section id="process" className="bg-white px-5 py-24 text-black sm:px-8 sm:py-32 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-8 lg:grid-cols-[.7fr_1.3fr]">
          <div><p className="text-xs font-bold uppercase tracking-[0.2em]">[ How we work ]</p><h2 className="sticky top-32 mt-5 max-w-md text-5xl font-semibold leading-[.98] tracking-[-0.06em] sm:text-7xl">Less theatre. More clarity.</h2></div>
          <div className="border-t border-black/15">
            {steps.map(([number, title, copy]) => <article key={number} className="grid gap-4 border-b border-black/15 py-8 sm:grid-cols-[auto_.7fr_1fr] sm:gap-8 sm:py-10"><span className="text-xs font-bold text-black/35">{number}</span><h3 className="text-2xl font-semibold tracking-tight">{title}</h3><p className="max-w-lg leading-relaxed text-black/55">{copy}</p></article>)}
          </div>
        </div>
      </div>
    </section>
  );
}
