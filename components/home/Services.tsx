const services = [
  { number: "01", title: "Logo Design", copy: "Unique business identities that fir your industry, surrounding and your needs and wants professionally.", tags: ["Brand Identity", "Logo Design", "Company Rebrand"] },
  { number: "02", title: "Motion Design", copy: "Expressive, intuitive websites that communicate your messages clearly and conveniently", tags: ["Social Media Videos", "Site launches/walkthrough", "Explanatory videos"] },
  { number: "03", title: "Digital Marketing & Support", copy: "It doesn't have to end with just the design, there is a need to post, run ads, monitor performance and track.", tags: ["Digital Marketing", "Visual Communication", "Adverts"] },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#f3f3ef] px-5 py-24 text-black sm:px-8 sm:py-32 lg:px-24">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-14 grid gap-50 items-center md:grid-cols-2">
          <p className="text-s font-bold uppercase tracking-[0.2em]">[ What I do ]</p>
          <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.05em] sm:text-6xl">Enabling visual communication</h2>
        </div>
        <div className="border-t border-black/20">
          {services.map((service) => (
            <article key={service.number} className="group grid gap-6 border-b border-black/20 py-8 transition md:grid-cols-[.25fr_1fr_1fr] md:items-start md:py-10">
              <span className="text-xs font-bold text-black/40">{service.number}</span>
              <h3 className="text-3xl font-semibold tracking-[-0.04em] transition-transform duration-300 group-hover:translate-x-2 sm:text-4xl">{service.title}</h3>
              <div>
                <p className="max-w-md text-base leading-relaxed text-black/60">{service.copy}</p>
                <div className="mt-5 flex flex-wrap gap-2">{service.tags.map((tag) => <span key={tag} className="rounded-full border border-black/15 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider">{tag}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
