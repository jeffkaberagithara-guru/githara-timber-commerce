"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { craftVideo } from "@/lib/media";

export function CraftVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videoRef.current?.pause();
    }
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().then(
        () => setPlaying(true),
        () => setPlaying(false),
      );
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  return (
    <div className="relative aspect-video overflow-hidden bg-[#d8d1c4]">
      <video
        ref={videoRef}
        className="h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={craftVideo.poster}
        aria-label="Woodworker sanding a timber plank in a workshop"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={craftVideo.src} type="video/mp4" />
      </video>
      <div className="from-forest/30 pointer-events-none absolute inset-0 bg-gradient-to-t to-transparent" />
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={playing ? "Pause workshop video" : "Play workshop video"}
        className="bg-forest/75 text-ivory hover:bg-forest absolute right-4 bottom-4 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/25 backdrop-blur-sm transition-colors"
      >
        {playing ? (
          <Pause className="h-4 w-4" aria-hidden />
        ) : (
          <Play className="h-4 w-4" aria-hidden />
        )}
      </button>
    </div>
  );
}
