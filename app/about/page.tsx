import Link from "next/link";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import HeroVideoBackground from "@/components/common/HeroVideoBackground";

type IconName = "spark" | "focus" | "arrow" | "layers" | "eye" | "bolt";

function Icon({ name }: { name: IconName }) {
  const paths: Record<IconName, React.ReactNode> = {
    spark: <path d="m12 2 1.7 6.3L20 10l-6.3 1.7L12 18l-1.7-6.3L4 10l6.3-1.7L12 2Z" />,
    focus: <><circle cx="12" cy="12" r="3" /><path d="M3 9V5a2 2 0 0 1 2-2h4M15 3h4a2 2 0 0 1 2 2v4M21 15v4a2 2 0 0 1-2 2h-4M9 21H5a2 2 0 0 1-2-2v-4" /></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
    layers: <><path d="m12 2 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 17l9 5 9-5" /></>,
    eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" /><circle cx="12" cy="12" r="2.5" /></>,
    bolt: <path d="m13 2-9 12h7l-1 8 9-12h-7l1-8Z" />,
  };

  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">{paths[name]}</svg>;
}

const values: { icon: IconName; title: string; copy: string }[] = [
  { icon: "spark", title: "Creative excellence", copy: "We pursue ideas with edge, clarity and enough restraint to let the right details speak." },
  { icon: "focus", title: "Purpose-driven design", copy: "Every choice earns its place by serving the story, the audience and the ambition." },
  { icon: "bolt", title: "Innovation", copy: "We stay curious, test boldly and use new possibilities where they create genuine value." },
  { icon: "layers", title: "Attention to detail", copy: "The small decisions shape the whole experience. We care deeply about every one of them." },
];

const process = [
  ["01", "Discover", "Listen, question and uncover the real opportunity."],
  ["02", "Design", "Shape a clear visual and strategic direction."],
  ["03", "Develop", "Build the system with precision and momentum."],
  ["04", "Deliver", "Launch confidently and equip the work to evolve."],
];

const features: { icon: IconName; title: string; copy: string }[] = [
  { icon: "spark", title: "Modern design", copy: "Contemporary without chasing trends—distinctive work made to stay relevant." },
  { icon: "bolt", title: "Fast turnaround", copy: "A focused process keeps decisions moving without compromising the craft." },
  { icon: "focus", title: "Strategic thinking", copy: "We find the reason before the form, creating work with direction and purpose." },
  { icon: "layers", title: "Brand consistency", copy: "Every touchpoint feels unmistakably yours, from the first impression to the last detail." },
  { icon: "eye", title: "Creative direction", copy: "One strong point of view guides the entire world around your brand." },
  { icon: "arrow", title: "User experience", copy: "Digital experiences that feel natural, useful and quietly memorable." },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-black text-white">
      <Navbar />

      <section className="relative isolate flex min-h-[84svh] items-center justify-center overflow-hidden bg-[#050806] px-5 pb-20 pt-36 text-center sm:px-8 sm:pb-28 lg:px-12">
        <HeroVideoBackground video={4} />
        <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.07)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
        <div className="pointer-events-none absolute right-[8%] top-[24%] h-3 w-3 animate-pulse rounded-full bg-[#09D35F] shadow-[0_0_30px_8px_rgba(51,84,255,.35)]" />
        <div className="relative mx-auto flex w-full max-w-[1200px] flex-col items-center">
          <p className="mb-8 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-white/50"><span className="h-px w-10 bg-[#09D35F]" />Independent creative studio</p>
          <h1 className="text-[clamp(4.6rem,14vw,13rem)] font-black uppercase leading-[.76] tracking-[-0.08em]">About<span className="block text-white/25">Pule Visuals</span></h1>
          <div className="mt-12 grid gap-6 border-t border-white/15 pt-7 md:grid-cols-2"><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#09D35F]">Malawi — Working globally.</p><p className="max-w-2xl text-xl leading-relaxed text-white/65 sm:text-2xl">We create brands, digital experiences and visuals that people remember.</p></div>
        </div>
      </section>

      <section className="bg-[#f3f3ef] px-5 py-24 text-black sm:px-8 sm:py-36 lg:px-12">
        <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-24">
          <div><p className="text-xs font-bold uppercase tracking-[0.2em]">[ Who we are ]</p><h2 className="mt-6 max-w-xl text-5xl font-semibold leading-[.98] tracking-[-0.06em] sm:text-7xl">A studio for ideas that deserve a stronger voice.</h2></div>
          <div className="flex flex-col justify-end"><p className="text-2xl leading-relaxed tracking-[-0.025em] text-black/70 sm:text-3xl">Pule Visuals is a multidisciplinary creative studio working across brand identity, UI/UX, websites, digital experiences and visual storytelling.</p><p className="mt-8 max-w-2xl text-base leading-relaxed text-black/55 sm:text-lg">We bring strategy and expression into the same room. The result is work that understands where a brand needs to go, communicates why it matters, and gives people a reason to care. No decoration for decoration&apos;s sake—just considered ideas, built beautifully.</p></div>
        </div>
      </section>

      <section className="bg-white px-5 pb-24 text-black sm:px-8 sm:pb-36 lg:px-12">
        <div className="mx-auto grid max-w-[1440px] gap-5 md:grid-cols-2">
          <article className="group flex min-h-[410px] flex-col justify-between rounded-3xl border border-black/10 bg-black p-8 text-white shadow-xl shadow-black/10 transition duration-500 hover:-translate-y-2 sm:p-10"><div className="grid h-12 w-12 place-items-center rounded-full border border-white/15 text-[#09D35F]"><Icon name="focus" /></div><div><p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-white/40">Our mission</p><h3 className="max-w-lg text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">Turn meaningful ideas into brands and experiences people choose to remember.</h3></div></article>
          <article className="group flex min-h-[410px] flex-col justify-between rounded-3xl border border-black/10 bg-[#09D35F] p-8 shadow-xl shadow-black/5 transition duration-500 hover:-translate-y-2 sm:p-10"><div className="grid h-12 w-12 place-items-center rounded-full border border-black/15"><Icon name="eye" /></div><div><p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-black/45">Our vision</p><h3 className="max-w-lg text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">Make African creativity impossible to overlook—locally grounded, globally resonant.</h3></div></article>
        </div>
      </section>

      <section className="bg-black px-5 py-24 sm:px-8 sm:py-36 lg:px-12">
        <div className="mx-auto max-w-[1440px]"><div className="mb-14 grid gap-5 md:grid-cols-2"><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#09D35F]">[ What guides us ]</p><h2 className="text-5xl font-semibold tracking-[-0.06em] sm:text-7xl">Values, with teeth.</h2></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{values.map((value, index) => <article key={value.title} className="group flex min-h-[340px] flex-col justify-between rounded-3xl border border-white/12 bg-white/[.04] p-7 transition duration-500 hover:-translate-y-2 hover:border-[#09D35F]/50 hover:bg-white/[.07]"><div className="flex items-start justify-between"><span className="grid h-12 w-12 place-items-center rounded-full border border-white/15 text-[#09D35F] transition group-hover:bg-[#09D35F] hover:text-white group-hover:text-black"><Icon name={value.icon} /></span><span className="text-xs text-white/25">0{index + 1}</span></div><div><h3 className="text-2xl font-semibold tracking-tight">{value.title}</h3><p className="mt-4 leading-relaxed text-white/50">{value.copy}</p></div></article>)}</div>
        </div>
      </section>

      <section className="bg-[#f3f3ef] px-5 py-24 text-black sm:px-8 sm:py-36 lg:px-12">
        <div className="mx-auto max-w-[1440px]"><p className="text-xs font-bold uppercase tracking-[0.2em]">[ Our process ]</p><h2 className="mt-5 max-w-3xl text-5xl font-semibold leading-[1] tracking-[-0.06em] sm:text-7xl">From first thought to final form.</h2>
          <div className="mt-16 grid md:grid-cols-4">{process.map(([number, title, copy], index) => <article key={number} className="group relative border-l border-black/20 pb-10 pl-6 md:border-l-0 md:border-t md:pb-0 md:pl-0 md:pr-8 md:pt-8"><span className="absolute -left-[5px] top-0 h-2.5 w-2.5 rounded-full bg-black transition duration-300 group-hover:scale-150 group-hover:bg-[#134000] hover:text-black md:-top-[5px] md:left-0" />{index < process.length - 1 && <span className="absolute left-0 top-0 hidden h-px w-0 bg-[#134000] transition-all duration-700 group-hover:w-full md:block" />}<span className="text-xs font-bold text-black/35">{number}</span><h3 className="mt-8 text-2xl font-semibold">{title}</h3><p className="mt-3 max-w-xs leading-relaxed text-black/55">{copy}</p></article>)}</div>
        </div>
      </section>

      <section className="bg-white px-5 pb-24 text-black sm:px-8 sm:pb-36 lg:px-12">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-3 lg:grid-cols-4">{[["50+", "Projects"], ["100%", "Client focus"], ["5+", "Creative disciplines"], ["∞", "Ideas"]].map(([number, label]) => <div key={label} className="group rounded-3xl border border-black/10 p-5 transition duration-300 hover:border-black/30 hover:bg-[#09D35F] hover:text-white sm:p-8"><strong className="block text-5xl font-semibold tracking-[-0.06em] sm:text-7xl">{number}</strong><p className="mt-8 text-xs font-bold uppercase tracking-[0.16em] text-black/45 group-hover:text-black/65">{label}</p></div>)}</div>
      </section>

      <section className="bg-black px-5 py-24 sm:px-8 sm:py-36 lg:px-12">
        <div className="mx-auto max-w-[1440px]"><div className="grid gap-6 lg:grid-cols-2"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#09D35F]">[ Why Pule Visuals ]</p><h2 className="sticky top-32 mt-6 max-w-lg text-5xl font-semibold leading-[.98] tracking-[-0.06em] sm:text-7xl">Sharp thinking. Beautifully made.</h2></div><div className="border-t border-white/15">{features.map((feature) => <article key={feature.title} className="group grid gap-4 border-b border-white/15 py-8 sm:grid-cols-[auto_.7fr_1fr] sm:gap-6"><span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-[#09D35F] transition group-hover:border-[#09D35F] group-hover:bg-[#09D35F] hover:text-white group-hover:text-black"><Icon name={feature.icon} /></span><h3 className="text-xl font-semibold">{feature.title}</h3><p className="leading-relaxed text-white/45">{feature.copy}</p></article>)}</div></div></div>
      </section>

      <section className="bg-[#f3f3ef] px-5 py-24 text-black sm:px-8 sm:py-36 lg:px-12">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-stretch">
          <div className="relative min-h-[520px] overflow-hidden rounded-3xl bg-[#d9d9d2]"><div className="absolute inset-5 rounded-2xl border border-black/10" /><div className="absolute inset-0 grid place-items-center bg-"><div className="grid h-44 w-44 place-items-center rounded-full border border-black/15 text-center text-xs font-bold uppercase tracking-[0.18em] text-black/35">Founder<br />portrait</div></div><span className="absolute bottom-7 left-7 rounded-full bg-black px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">Malawi</span></div>
          <div className="flex flex-col justify-between rounded-3xl border border-black/10 bg-white p-7 sm:p-10"><div><p className="text-xs font-bold uppercase tracking-[0.2em]">[ Meet the founder ]</p><h2 className="mt-6 text-5xl font-semibold leading-[.95] tracking-[-0.06em] sm:text-7xl">Creative by instinct. Intentional by design.</h2><p className="mt-8 max-w-2xl text-lg leading-relaxed text-black/60">Pule founded the studio from a belief that memorable brands begin with honest curiosity. Blending a love for visual culture, technology and human behaviour, he leads every project with the same aim: find the idea worth caring about, then craft it with conviction.</p></div><div className="mt-12 flex flex-wrap items-end justify-between gap-8 border-t border-black/15 pt-7"><p className="-rotate-3 text-3xl font-semibold italic tracking-[-0.05em]">Pule.</p><div className="flex gap-2"><a href="#" className="rounded-full border border-black/15 px-4 py-2 text-sm font-semibold transition hover:bg-black hover:text-white">Instagram</a><a href="#" className="rounded-full border border-black/15 px-4 py-2 text-sm font-semibold transition hover:bg-black hover:text-white">LinkedIn</a></div></div></div>
        </div>
      </section>

      <section className="bg-[#f3f3ef] px-5 pb-24 sm:px-8 sm:pb-36 lg:px-12">
        <div className="mx-auto max-w-[1440px] overflow-hidden rounded-3xl bg-[#09D35F] px-6 py-16 text-center text-black shadow-2xl shadow-black/10 sm:px-12 sm:py-24"><p className="text-xs font-bold uppercase tracking-[0.2em]">Your next chapter starts here</p><h2 className="mx-auto mt-6 max-w-5xl text-5xl font-black uppercase leading-[.88] tracking-[-0.065em] sm:text-8xl">Let&apos;s build something unforgettable.</h2><Link href="/contact" className="group mt-10 inline-flex items-center gap-5 rounded-full bg-black px-7 py-4 text-sm font-bold text-white transition duration-300 hover:scale-105"><span>Start your project</span><span className="transition-transform group-hover:translate-x-1">↗</span></Link></div>
      </section>

      <Footer />
    </main>
  );
}
