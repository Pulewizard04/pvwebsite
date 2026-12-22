"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { mediaPath } from "@/data/imagePaths";
import type { ProjectMedia } from "@/types/portfolio";

function formatTime(time: number) {
  if (!Number.isFinite(time)) return "0:00";
  return `${Math.floor(time / 60)}:${Math.floor(time % 60).toString().padStart(2, "0")}`;
}

export default function ProjectVideoPlayer({ folder, media, title }: { folder: string; media: ProjectMedia; title: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(.8);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const syncTime = () => setCurrentTime(video.currentTime);
    const syncDuration = () => setDuration(video.duration || 0);
    const syncPlaying = () => setPlaying(!video.paused);
    video.addEventListener("timeupdate", syncTime);
    video.addEventListener("loadedmetadata", syncDuration);
    video.addEventListener("durationchange", syncDuration);
    video.addEventListener("play", syncPlaying);
    video.addEventListener("pause", syncPlaying);
    return () => {
      video.removeEventListener("timeupdate", syncTime);
      video.removeEventListener("loadedmetadata", syncDuration);
      video.removeEventListener("durationchange", syncDuration);
      video.removeEventListener("play", syncPlaying);
      video.removeEventListener("pause", syncPlaying);
    };
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => setPlaying(false));
    else video.pause();
  };

  const setVolumeLevel = (level: number) => {
    const nextMuted = level === 0;
    setVolume(level);
    setMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.volume = level;
      videoRef.current.muted = nextMuted;
    }
  };

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (videoRef.current) videoRef.current.muted = nextMuted;
  };

  if (failed) return <div className="grid aspect-video place-items-center rounded-3xl bg-[#134000] text-[10px] font-bold uppercase tracking-[.18em] text-white/65" role="img" aria-label={`${title} video unavailable; solid color fallback`}>Project video unavailable</div>;

  return <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#080a09] text-white">
    <div className="relative aspect-video bg-black"><video ref={videoRef} src={mediaPath(folder, media)} muted={muted} loop playsInline preload="metadata" onError={() => setFailed(true)} onEnded={() => setPlaying(false)} aria-label={`${title} project video`} className="h-full w-full object-contain" /><button type="button" onClick={togglePlayback} aria-label={playing ? "Pause project video" : "Play project video"} className="absolute inset-0 m-auto grid h-16 w-16 place-items-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition hover:scale-105 hover:bg-[#09D35F] hover:text-black">{playing ? <Pause className="h-6 w-6" /> : <Play className="ml-1 h-6 w-6" />}</button></div>
    <div className="p-4 sm:px-6"><div className="flex items-center gap-3"><button type="button" onClick={togglePlayback} aria-label={playing ? "Pause project video" : "Play project video"} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#09D35F] text-black transition hover:bg-white">{playing ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}</button><span className="w-10 text-[10px] tabular-nums text-white/45">{formatTime(currentTime)}</span><label className="flex min-w-0 flex-1 items-center"><span className="sr-only">Seek project video</span><input type="range" min="0" max={duration || 0} step="0.1" value={Math.min(currentTime, duration || 0)} onChange={(event) => { const time = Number(event.target.value); setCurrentTime(time); if (videoRef.current) videoRef.current.currentTime = time; }} aria-label="Seek project video" className="w-full accent-[#09D35F]" /></label><span className="w-10 text-right text-[10px] tabular-nums text-white/45">{formatTime(duration)}</span><button type="button" onClick={toggleMute} aria-label={muted ? "Enable project video sound" : "Mute project video"} aria-pressed={!muted} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-white transition hover:border-[#09D35F] hover:text-[#09D35F]">{muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}</button></div><div className="mt-3 flex items-center gap-3 pl-[52px]"><span className="text-[8px] font-bold uppercase tracking-[.15em] text-white/35">Volume</span><input type="range" min="0" max="1" step="0.01" value={muted ? 0 : volume} onChange={(event) => setVolumeLevel(Number(event.target.value))} aria-label="Project video volume" className="w-28 accent-[#09D35F]" /></div></div>
  </div>;
}
