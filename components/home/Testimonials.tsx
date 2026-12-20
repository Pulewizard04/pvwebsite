const quotes = [
  { quote: "Besides being a good graphic designer, he's an exceptional business partner! He's our go to guy!", name: "Peter Migogo", role: "Co-Founder, Motion Pictures Malawi" },
  { quote: "We had one simple conversation with him and the results? like we had known him for years.", name: "Ahmed Janny Daud", role: "Creative Director, OXIS" },
];

export default function Testimonials() {
  return (
    <section className="bg-[#09D35F] px-5 py-24 text-white sm:px-8 sm:py-32 lg:px-24">
      <div className="mx-auto max-w-[1440px]">
        <p className="mb-12 text-xs font-semibold uppercase tracking-[0.2em]">[ What people say about PULE]</p>
        <div className="grid gap-px overflow-hidden rounded-3xl bg-black/15 lg:grid-cols-2">
          {quotes.map(({ quote, name, role }) => <figure key={name} className="flex min-h-[400px] flex-col justify-between bg-[#09D35F] p-7 sm:p-10"><blockquote className="text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">“{quote}”</blockquote><figcaption className="mt-12 border-t border-black/20 pt-5"><p className="font-bold">{name}</p><p className="mt-1 text-m text-black/55">{role}</p></figcaption></figure>)}
        </div>
      </div>
    </section>
  );
}
