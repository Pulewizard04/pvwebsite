"use client";

import Image from "next/image";
import type { ComponentType, ReactNode } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Bookmark,
  CalendarDays,
  Check,
  Film,
  Heart,
  Megaphone,
  MessageCircle,
  MousePointerClick,
  PenTool,
  Play,
  Send,
} from "lucide-react";
import { SiFacebook, SiInstagram, SiWhatsapp } from "react-icons/si";
import AutoVideo from "@/components/common/AutoVideo";
import { serviceMedia, type ServiceKey } from "@/data/services";

const ease = [0.22, 1, 0.36, 1] as const;

const rise = (delay = 0, y = 40) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.9, delay, ease },
});

function Chip({ icon: Icon, children, className = "", delay = 0 }: { icon: typeof Heart; children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div {...rise(delay, 18)} className={`absolute z-20 flex items-center gap-2.5 rounded-2xl border border-white/15 bg-[#0b0f0c]/80 py-2 pl-2 pr-4 text-white shadow-2xl shadow-black/40 backdrop-blur-xl ${className}`}>
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#09D35F] text-black"><Icon className="h-4 w-4" aria-hidden="true" /></span>
      <span className="whitespace-nowrap text-[11px] font-semibold leading-tight">{children}</span>
    </motion.div>
  );
}

export function Phone({ src, featured = false }: { src: string; featured?: boolean }) {
  return (
    <div className="relative aspect-[9/18.5] w-full overflow-hidden rounded-[1.4rem] border-[5px] border-[#1a1e1b] bg-[#0c0f0d] shadow-[0_40px_90px_-20px_rgba(0,0,0,.75)] ring-1 ring-white/10 sm:rounded-[2rem]">
      <AutoVideo src={src} className="absolute inset-0 h-full w-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35" />
      <span aria-hidden="true" className="absolute left-1/2 top-1.5 h-2.5 w-10 -translate-x-1/2 rounded-full bg-black sm:h-3 sm:w-12" />
      {featured && (
        <div className="absolute inset-x-3 top-6 flex items-center gap-2 sm:top-7">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-[#09D35F] text-[9px] font-black text-black">YB</span>
          <span className="text-[10px] font-semibold text-white">yourbrand</span>
          <span className="ml-auto rounded-full border border-white/30 px-2 py-0.5 text-[8px] font-semibold text-white">Follow</span>
        </div>
      )}
      <div aria-hidden="true" className="absolute bottom-3 right-2.5 flex flex-col items-center gap-3 text-white sm:bottom-4 sm:right-3">
        <Heart className="h-3.5 w-3.5 fill-white sm:h-4 sm:w-4" />
        <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        <Send className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        <Bookmark className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
      </div>
      <div aria-hidden="true" className="absolute bottom-3 left-3 right-10 space-y-1.5 sm:bottom-4">
        <span className="block h-1.5 w-3/4 rounded-full bg-white/70" />
        <span className="block h-1.5 w-1/2 rounded-full bg-white/40" />
      </div>
    </div>
  );
}

export function SocialVisual() {
  const [left, center, right] = serviceMedia.socialReels;
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[580px]">
      <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-[#09D35F]/20 blur-[90px]" />
      <motion.div {...rise(0.15)} className="absolute left-[2%] top-[16%] w-[29%] -rotate-[7deg]"><Phone src={left} /></motion.div>
      <motion.div {...rise(0)} className="absolute left-1/2 top-[4%] z-10 w-[38%] -translate-x-1/2"><Phone src={center} featured /></motion.div>
      <motion.div {...rise(0.25)} className="absolute right-[2%] top-[18%] w-[29%] rotate-[7deg]"><Phone src={right} /></motion.div>
      <Chip icon={CalendarDays} delay={0.4} className="left-0 top-[4%]">Content planned<br /><span className="font-normal text-white/55">a month ahead</span></Chip>
      <Chip icon={Heart} delay={0.55} className="right-0 top-[64%]">Saved & shared<br /><span className="font-normal text-white/55">by the right people</span></Chip>
      <Chip icon={MessageCircle} delay={0.7} className="bottom-[2%] left-[8%]">&ldquo;Hi, do you deliver?&rdquo;<br /><span className="font-normal text-white/55">New enquiry</span></Chip>
    </div>
  );
}

function Tile({ children, className = "", label, delay = 0 }: { children: ReactNode; className?: string; label?: string; delay?: number }) {
  return (
    <motion.figure {...rise(delay, 30)} className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#141815] ${className}`}>
      {children}
      {label && <figcaption className="absolute bottom-2.5 left-2.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[.12em] text-white backdrop-blur-md">{label}</figcaption>}
    </motion.figure>
  );
}

export function DesignVisual() {
  const { kometsa, beautyPost, plated } = serviceMedia.brand;
  const swatches = ["#09D35F", "#134000", "#121212", "#f3f3ef"];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[580px]">
      <div aria-hidden="true" className="absolute inset-[15%] rounded-full bg-[#09D35F]/15 blur-[90px]" />
      <div className="relative grid h-full grid-cols-6 grid-rows-6 gap-2.5 sm:gap-3">
        <Tile className="col-span-4 row-span-3" label="Logo design" delay={0}>
          <Image src={kometsa} alt="Kometsa Production logo on a dark backdrop" fill sizes="(min-width: 1024px) 380px, 60vw" className="object-cover transition duration-700 group-hover:scale-105" />
        </Tile>
        <Tile className="col-span-2 row-span-4" label="Social post" delay={0.1}>
          <Image src={beautyPost} alt="Beauty Works by Sue logo presented as a social media carousel post" fill sizes="(min-width: 1024px) 190px, 30vw" className="object-cover transition duration-700 group-hover:scale-105" />
        </Tile>
        <Tile className="col-span-3 row-span-3" label="Brand in use" delay={0.2}>
          <Image src={plated} alt="Plated by Sam logo applied over food photography" fill sizes="(min-width: 1024px) 290px, 45vw" className="object-cover transition duration-700 group-hover:scale-105" />
        </Tile>
        <Tile className="col-span-1 row-span-3 grid place-items-center bg-[#f3f3ef] text-black" delay={0.3}>
          <span className="text-3xl font-semibold tracking-[-.06em] sm:text-5xl">Aa</span>
          <span className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[8px] font-bold uppercase tracking-[.14em] text-black/40 [writing-mode:vertical-rl]">Type</span>
        </Tile>
        <Tile className="col-span-2 row-span-2 flex flex-col p-2.5 sm:p-3" delay={0.4}>
          <span className="text-[9px] font-bold uppercase tracking-[.14em] text-white/45">Palette</span>
          <div className="mt-2 grid flex-1 grid-cols-4 gap-1.5">
            {swatches.map((color) => <span key={color} className="rounded-lg border border-white/10" style={{ background: color }} title={color} />)}
          </div>
        </Tile>
      </div>
      <Chip icon={PenTool} delay={0.5} className="-left-2 top-[44%] sm:-left-6">One identity<br /><span className="font-normal text-white/55">logo, feed & shelf</span></Chip>
    </div>
  );
}

export function MotionVisual() {
  const { main, side, product } = serviceMedia.motionReels;
  const tracks = [
    { color: "bg-[#09D35F]", clips: [[0, 28], [32, 30], [66, 30]] },
    { color: "bg-white/70", clips: [[6, 44], [56, 38]] },
    { color: "bg-[#134000]", clips: [[0, 100]] },
  ];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[580px]">
      <div aria-hidden="true" className="absolute inset-[14%] rounded-full bg-[#09D35F]/20 blur-[90px]" />
      <motion.div {...rise(0.2)} className="absolute left-[4%] top-[12%] w-[26%] -rotate-6 overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/50">
        <div className="relative aspect-[9/16]"><AutoVideo src={product} className="absolute inset-0 h-full w-full object-cover" /></div>
      </motion.div>
      <motion.div {...rise(0)} className="absolute left-1/2 top-[2%] z-10 w-[40%] -translate-x-1/2 overflow-hidden rounded-[1.6rem] border border-white/15 shadow-[0_40px_90px_-20px_rgba(0,0,0,.8)]">
        <div className="relative aspect-[9/16]">
          <AutoVideo src={main} className="absolute inset-0 h-full w-full object-cover" />
          <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[.12em] text-white backdrop-blur-md"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />Logo animation</span>
        </div>
      </motion.div>
      <motion.div {...rise(0.3)} className="absolute right-[4%] top-[16%] w-[26%] rotate-6 overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/50">
        <div className="relative aspect-[9/16]"><AutoVideo src={side} className="absolute inset-0 h-full w-full object-cover" /></div>
      </motion.div>
      <motion.div {...rise(0.45, 24)} className="absolute inset-x-0 bottom-0 z-20 rounded-2xl border border-white/10 bg-[#0b0f0c]/85 p-3 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-4">
        <div className="mb-3 flex items-center gap-2 text-white">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-[#09D35F] text-black"><Play className="ml-0.5 h-3.5 w-3.5" aria-hidden="true" /></span>
          <Film className="h-3.5 w-3.5 text-white/45" aria-hidden="true" />
          <span className="text-[10px] font-semibold uppercase tracking-[.14em] text-white/60">Reel edit · 00:15</span>
        </div>
        <div className="relative space-y-1.5" aria-hidden="true">
          {tracks.map((track, index) => (
            <div key={index} className="relative h-3 rounded bg-white/[.05] sm:h-4">
              {track.clips.map(([start, width]) => <span key={start} className={`absolute inset-y-0 rounded ${track.color}`} style={{ left: `${start}%`, width: `${width}%`, opacity: index === 2 ? 0.8 : 0.9 }} />)}
            </div>
          ))}
          <motion.span className="absolute -inset-y-1 w-0.5 rounded-full bg-white shadow-[0_0_12px_white]" animate={{ left: ["0%", "100%"] }} transition={{ duration: 6, repeat: Infinity, ease: "linear" }} />
        </div>
      </motion.div>
    </div>
  );
}

export function CampaignVisual() {
  const funnel = [
    { icon: Megaphone, label: "Reach", width: "100%" },
    { icon: MousePointerClick, label: "Clicks", width: "64%" },
    { icon: MessageCircle, label: "Enquiries", width: "38%" },
    { icon: Check, label: "Sales", width: "22%" },
  ];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[580px]">
      <div aria-hidden="true" className="absolute inset-[14%] rounded-full bg-[#09D35F]/20 blur-[90px]" />
      <motion.article {...rise(0)} className="absolute left-0 top-[4%] w-[62%] overflow-hidden rounded-3xl border border-black/5 bg-white text-black shadow-[0_40px_90px_-20px_rgba(0,0,0,.6)]">
        <div className="flex items-center gap-2.5 p-3">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#134000] text-[10px] font-black text-[#09D35F]">PS</span>
          <div><p className="text-[11px] font-bold leading-tight">Plated by Sam</p><p className="text-[9px] text-black/45">Sponsored</p></div>
        </div>
        <div className="relative aspect-[4/3]"><Image src={serviceMedia.brand.plated} alt="Example ad creative using the Plated by Sam brand" fill sizes="(min-width: 1024px) 360px, 60vw" className="object-cover" /></div>
        <div className="p-3">
          <p className="text-[11px] font-semibold leading-snug">Weekend special. Order before Friday and we&apos;ll handle the rest.</p>
          <span className="mt-2.5 flex items-center justify-between rounded-xl bg-[#09D35F] px-3 py-2 text-[11px] font-bold">Order now <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></span>
        </div>
      </motion.article>
      <motion.div {...rise(0.25)} className="absolute bottom-[6%] right-0 z-10 w-[58%] rounded-3xl border border-white/10 bg-[#0b0f0c]/90 p-4 text-white shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-5">
        <p className="text-[10px] font-bold uppercase tracking-[.16em] text-white/45">Campaign flow</p>
        <div className="mt-4 space-y-3">
          {funnel.map(({ icon: Icon, label, width }, index) => (
            <div key={label} className="flex items-center gap-3">
              <Icon className="h-3.5 w-3.5 shrink-0 text-[#09D35F]" aria-hidden="true" />
              <span className="w-16 text-[10px] font-semibold text-white/70">{label}</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                <motion.span className="block h-full rounded-full bg-[#09D35F]" initial={{ width: 0 }} whileInView={{ width }} viewport={{ once: true }} transition={{ duration: 1.1, delay: 0.4 + index * 0.12, ease }} />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
      <motion.div {...rise(0.45, 18)} className="absolute right-[6%] top-[8%] z-10 flex gap-2">
        {[SiInstagram, SiFacebook, SiWhatsapp].map((Icon, index) => <span key={index} className="grid h-10 w-10 place-items-center rounded-2xl border border-white/15 bg-[#0b0f0c]/80 text-white backdrop-blur-xl"><Icon className="h-4 w-4" aria-hidden="true" /></span>)}
      </motion.div>
    </div>
  );
}

export const serviceVisuals: Record<ServiceKey, ComponentType> = {
  social: SocialVisual,
  design: DesignVisual,
  motion: MotionVisual,
  campaigns: CampaignVisual,
};
