import HeroVideoBackground from "@/components/common/HeroVideoBackground";

const tools = [
  { short: "Ae", name: "Adobe After Effects", tone: "#a991ff" },
  { short: "Ai", name: "Adobe Illustrator", tone: "#ff9b45" },
  { short: "Ps", name: "Adobe Photoshop", tone: "#65c7ff" },
  { short: "F", name: "Figma", tone: "#f5a06e" },
];

export default function Toolkit() {
  return (
    <section className="bg-[#f3f3ef] px-3 py-6 sm:px-6 lg:px-10">
      <div className="relative isolate mx-auto max-w-[1440px] overflow-hidden rounded-[2rem] bg-[#101410] p-7 text-white sm:rounded-[2.75rem] sm:p-12 lg:p-16">
        <HeroVideoBackground video={1} />
        <div aria-hidden="true" className="absolute inset-0 bg-black/35" />
        <div className="relative z-10 grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#09D35F]">My creative toolkit</p>
            <h2 className="mt-4 max-w-lg text-4xl font-semibold leading-[.98] tracking-[-.06em] sm:text-6xl">Fluent in the tools that bring ideas to life.</h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/55">From the first sketch to the final frame, I move comfortably between design, layout and motion.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {tools.map((tool) => (
              <div key={tool.name} className="rounded-2xl border border-white/10 bg-white/[.035] p-4 transition hover:-translate-y-1 hover:border-[#09D35F]/50 sm:p-5">
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 text-lg font-black" style={{ color: tool.tone }}>{tool.short}</span>
                <p className="mt-8 text-[10px] font-bold uppercase tracking-[.13em] text-white/75">{tool.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
