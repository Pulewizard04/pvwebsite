"use client";

import { useEffect, useRef, useState } from "react";
import type { WheelEvent } from "react";
import { ArrowUpRight, Clapperboard, Maximize2, Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { reels } from "@/data/reels";

type Reel = (typeof reels)[number];

function ReelCard({ reel, index, onExpand, decorative = false }: { reel: Reel; index: number; onExpand?: () => void; decorative?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    if (isVisible && isPlaying) void video.play().catch(() => setIsPlaying(false));
    else video.pause();
  }, [isPlaying, isVisible]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <article className="relative h-[330px] w-[190px] shrink-0 overflow-hidden rounded-[1.5rem] border border-white/15 bg-[#101411] shadow-[0_20px_70px_rgba(0,0,0,.28)] sm:h-[390px] sm:w-[225px] sm:rounded-[1.8rem]">
      <video ref={videoRef} src={reel.src} muted loop playsInline preload="metadata" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/5" />
      <div className="absolute inset-x-3 top-3 flex items-center justify-between text-white">
        <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[.14em] backdrop-blur-md">{reel.category}</span>
        <span className="grid h-8 w-8 place-items-center rounded-full border border-white/20 bg-black/25 text-[10px] font-semibold backdrop-blur-md">{String(index + 1).padStart(2, "0")}</span>
      </div>
      {!decorative && <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3 text-white">
        <div><p className="text-sm font-semibold">{reel.title}</p><p className="mt-1 text-[10px] text-white/65">Short-form edit</p></div>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={togglePlayback} aria-label={isPlaying ? `Pause ${reel.title}` : `Play ${reel.title}`} className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-black/35 backdrop-blur-md transition hover:bg-white hover:text-black">{isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}</button>
          <button type="button" onClick={onExpand} aria-label={`Expand ${reel.title}`} className="grid h-9 w-9 place-items-center rounded-full bg-[#09D35F] text-black transition hover:bg-white"><Maximize2 className="h-3.5 w-3.5" /></button>
        </div>
      </div>}
    </article>
  );
}

export default function SocialReels() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selected = selectedIndex === null ? null : reels[selectedIndex];
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalPlaying, setModalPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(0.8);
  const railRef = useRef<HTMLDivElement>(null);
  const interactionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [interacting, setInteracting] = useState(false);

  const handleRailWheel = (event: WheelEvent<HTMLDivElement>) => {
    const rail = railRef.current;
    if (!rail) return;
    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) event.preventDefault();
    setInteracting(true);
    rail.scrollLeft += Math.abs(event.deltaY) > Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
    if (interactionTimer.current) clearTimeout(interactionTimer.current);
    interactionTimer.current = setTimeout(() => setInteracting(false), 1200);
  };

  useEffect(() => {
    const video = modalVideoRef.current;
    if (!video || selectedIndex === null) {
      setModalVisible(false);
      return;
    }
    video.currentTime = 0;
    video.muted = muted;
    video.volume = volume;
    const observer = new IntersectionObserver(([entry]) => setModalVisible(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(video);
    return () => observer.disconnect();
  }, [selectedIndex]);

  useEffect(() => {
    const video = modalVideoRef.current;
    if (!video) return;
    video.muted = muted;
    video.volume = volume;
    if (selectedIndex !== null && modalVisible && modalPlaying) {
      void video.play().then(() => setModalPlaying(true)).catch(() => {
        video.muted = true;
        setMuted(true);
        void video.play().then(() => setModalPlaying(true)).catch(() => setModalPlaying(false));
      });
    } else {
      video.pause();
    }
  }, [modalPlaying, modalVisible, muted, selectedIndex, volume]);

  useEffect(() => {
    if (selectedIndex === null) {
      setModalPlaying(false);
      setMuted(true);
      return;
    }
    setModalPlaying(true);
    setMuted(false);
  }, [selectedIndex]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const previousBodyOverflow = document.body.style.overflow;
    const previousDocumentOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      const video = modalVideoRef.current;
      if (video) {
        video.pause();
        video.muted = true;
      }
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousDocumentOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedIndex]);

  const openReel = (index: number) => {
    setMuted(false);
    setModalPlaying(true);
    setSelectedIndex(index);
  };

  const toggleModalPlayback = () => {
    const video = modalVideoRef.current;
    if (!video) return;
    if (modalPlaying) {
      video.pause();
      video.muted = true;
      setMuted(true);
      setModalPlaying(false);
    } else {
      setModalPlaying(true);
    }
  };

  const toggleMute = () => {
    const video = modalVideoRef.current;
    const nextMuted = !muted;
    if (video) video.muted = nextMuted;
    setMuted(nextMuted);
  };

  const closeReel = () => {
    const video = modalVideoRef.current;
    if (video) {
      video.pause();
      video.muted = true;
    }
    setMuted(true);
    setModalPlaying(false);
    setSelectedIndex(null);
  };

  return (
    <section className="overflow-hidden bg-[#080b09] py-20 text-white sm:py-28" aria-labelledby="reels-heading">
      <div className="mx-auto mb-10 flex max-w-[1440px] flex-col gap-6 px-5 sm:px-8 lg:mb-14 lg:flex-row lg:items-end lg:justify-between lg:px-12">
        <div><p className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.24em] text-[#09D35F]"><Clapperboard className="h-4 w-4" /> Proof in motion / recent reels</p><h2 id="reels-heading" className="text-4xl font-semibold tracking-[-.06em] sm:text-6xl">Don&apos;t take my word for it.<br /> <span className="text-white/35">Watch.</span></h2></div>
        <p className="max-w-md text-sm leading-relaxed text-white/55">Social edits, logo animations, product videos and event highlights made for brands like yours. Open any reel to see the brief behind it.</p>
      </div>

      <div ref={railRef} onWheel={handleRailWheel} onTouchStart={() => { setInteracting(true); if (interactionTimer.current) clearTimeout(interactionTimer.current); }} onTouchEnd={() => { interactionTimer.current = setTimeout(() => setInteracting(false), 1200); }} className={`reel-marquee ${selected || interacting ? "reel-marquee-paused" : ""}`} aria-label="Scrollable video reels">
        <div className="reel-track">{[0, 1].map((group) => <div key={group} className="reel-group" aria-hidden={group === 1}>
          {reels.map((reel, index) => <ReelCard key={`${group}-${reel.id}`} reel={reel} index={index} decorative={group === 1} onExpand={() => openReel(index)} />)}
        </div>)}</div>
      </div>
      <div className="mx-auto mt-8 flex max-w-[1440px] items-center gap-3 px-5 text-[10px] font-medium uppercase tracking-[.18em] text-white/35 sm:px-8 lg:px-12"><span className="h-px w-8 bg-[#09D35F]" /> Scroll sideways to explore <ArrowUpRight className="h-3.5 w-3.5" /></div>

      {selected && <div className="fixed inset-0 z-[100] grid place-items-center p-4 sm:p-8" role="dialog" aria-modal="true" aria-label={`${selected.title} reel`} onClick={(event) => { if (event.target === event.currentTarget) closeReel(); }}>
        <div aria-hidden="true" className="absolute inset-0 bg-black/70 backdrop-blur-2xl" />
        <div className="relative grid max-h-[90svh] w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/15 bg-[#111512]/95 shadow-2xl shadow-black/50 sm:grid-cols-[.9fr_1.1fr]">
          <button type="button" onClick={closeReel} aria-label="Close reel" className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full border border-white/35 bg-black/55 text-white shadow-lg backdrop-blur-md transition hover:bg-white hover:text-black sm:right-5 sm:top-5"><X className="h-4 w-4" /></button>
          <div className="relative mx-auto aspect-[9/16] max-h-[38svh] w-full max-w-[330px] overflow-hidden bg-black sm:mx-0 sm:max-h-[90svh] sm:max-w-none">
            <video ref={modalVideoRef} key={selected.id} src={selected.src} muted loop playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
          <div className="relative flex max-h-[50svh] flex-col justify-between overflow-y-auto p-6 sm:max-h-[90svh] sm:p-9 lg:p-12">
            <div className="pt-4 sm:pt-14"><p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#09D35F]">{selected.category} / {String(selectedIndex! + 1).padStart(2, "0")}</p><h3 className="mt-4 text-4xl font-semibold tracking-[-.06em] sm:text-5xl">{selected.title}</h3><div className="mt-5 border-l border-[#09D35F]/60 pl-4"><p className="text-[9px] font-bold uppercase tracking-[.16em] text-white/35">Creative brief</p><p className="mt-2 max-w-sm text-sm leading-6 text-white/70">{selected.brief}</p></div><div className="mt-6 grid gap-4 border-t border-white/10 pt-5"><div><p className="text-[9px] font-bold uppercase tracking-[.16em] text-white/35">Visual direction</p><p className="mt-2 text-xs leading-6 text-white/60">{selected.direction}</p></div><div><p className="text-[9px] font-bold uppercase tracking-[.16em] text-white/35">Audience</p><p className="mt-2 text-xs leading-6 text-white/60">{selected.audience}</p></div><div><p className="text-[9px] font-bold uppercase tracking-[.16em] text-white/35">Sample measurement</p><p className="mt-2 text-xs leading-6 text-white/60">{selected.sampleMetric}</p></div></div></div>
            <div className="mt-10 flex items-center gap-3 border-t border-white/10 pt-5">
              <button type="button" onClick={toggleModalPlayback} aria-label={modalPlaying ? "Pause reel" : "Play reel"} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 text-white transition hover:bg-white hover:text-black">{modalPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}</button>
              <button type="button" onClick={toggleMute} aria-label={muted ? "Unmute reel" : "Mute reel"} aria-pressed={!muted} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 text-white transition hover:bg-white hover:text-black">{muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}</button>
              <label className="hidden flex-1 items-center gap-3 text-xs text-white/55 md:flex">
                <span className="sr-only">Reel volume</span>
                <input type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => setVolume(Number(event.target.value))} aria-label="Reel volume" className="w-full accent-[#09D35F]" />
              </label>
            </div>
          </div>
        </div>
      </div>}
    </section>
  );
}
