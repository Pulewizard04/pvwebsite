import { Quote, UserRound } from "lucide-react";

const quotes = [
  { quote: "Besides being a good graphic designer, he's an exceptional business partner! He's our go to guy!", name: "Peter Migogo", role: "Co-Founder, Motion Pictures Malawi" },
  { quote: "We had one simple conversation with him and the results? like we had known him for years.", name: "Ahmed Janny Daud", role: "Creative Director, OXIS" },
];

export default function Testimonials() {
  return <section className="bg-[#09D35F] px-5 py-24 text-white sm:px-8 sm:py-32 lg:px-24"><div className="mx-auto max-w-[1440px]"><p className="mb-12 text-xs font-semibold uppercase tracking-[0.2em]">[ What people say about PULE ]</p><div className="grid gap-px overflow-hidden rounded-3xl bg-black/15 lg:grid-cols-2">{quotes.map(({ quote, name, role }, index) => <figure key={name} className="relative flex min-h-[400px] flex-col justify-between bg-[#09D35F] p-7 sm:p-10"><Quote className="absolute right-7 top-7 h-8 w-8 text-black/15" /><blockquote className="max-w-xl text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">“{quote}”</blockquote><figcaption className="mt-12 flex items-center gap-4 border-t border-black/20 pt-5"><span className="grid h-12 w-12 place-items-center rounded-full border border-black/20 bg-black/[.06]"><UserRound className="h-6 w-6 text-black/60" aria-hidden="true" /></span><div><p className="font-bold">{name}</p><p className="mt-1 text-xs text-black/55">{role}</p></div><span className="ml-auto text-[9px] font-bold uppercase tracking-widest text-black/35">0{index + 1}</span></figcaption></figure>)}</div></div></section>;
}
