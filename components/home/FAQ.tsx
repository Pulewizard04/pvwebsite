const questions = [
  ["What kind of projects do you take on?", "We partner on brand identities, digital products, campaign worlds and motion systems—often combining several into one focused engagement."],
  ["How long does a typical project take?", "Most projects run between 7 Days to anywhere. After our first conversation, we will recommend a timeline shaped around your scope and launch date."],
  ["Do you work with teams outside Malawi?", "Absolutely.I am based in Malawi and built to collaborate remotely with ambitious teams anywhere in the world."],
  ["How much does a project cost?", "Every engagement is scoped around the value and complexity of the work. Our pricing page gives useful starting points, and a short call lets us create an accurate proposal."],
];

export default function FAQ() {
  return (
    <section className="bg-[#f3f3ef] px-5 py-24 text-black sm:px-8 sm:py-32 lg:px-12">
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[.7fr_1.3fr]">
        <div><p className="text-xs font-bold uppercase tracking-[0.2em]">[ FAQ ]</p><h2 className="mt-5 text-5xl font-semibold tracking-[-0.06em] sm:text-7xl">Good questions.</h2></div>
        <div className="border-t border-black/20 font-regular">
          {questions.map(([question, answer]) => <details key={question} className="group border-b border-black/20 "><summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-7 text-xl font-semibold sm:text-2xl"><span>{question}</span><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-black/20 text-xl transition group-open:rotate-45 group-hover:bg-black group-hover:text-white">+</span></summary><p className="max-w-2xl pb-7 pr-10 leading-relaxed text-black/60">{answer}</p></details>)}
        </div>
      </div>
    </section>
  );
}
