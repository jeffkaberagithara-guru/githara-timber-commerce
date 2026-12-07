"use client";

import Image from "next/image";
import { useState } from "react";

export function ProductGallery({ name, image }: { name: string; image: string }) {
  // Curated showcase uses one primary image per material; thumbnails provide a gallery UX pattern.
  const views = [
    { src: image, label: "Primary view" },
    { src: image, label: "Detail view" },
    { src: image, label: "In-context view" },
  ];
  const [active, setActive] = useState(0);

  return (
    <div className="space-y-4">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#e8e2d7] sm:aspect-[4/3]">
        <Image
          src={views[active].src}
          alt={`${name} — ${views[active].label.toLowerCase()} (demo image)`}
          fill
          priority
          className="object-cover transition-opacity duration-300"
          sizes="(max-width: 1024px) 100vw, 58vw"
        />
        <div className="absolute left-4 top-4 sm:left-6 sm:top-6">
          <div className="border border-white/20 bg-forest/78 px-3 py-2 backdrop-blur-sm">
            <p className="font-mono text-[9px] tracking-[0.14em] text-oak uppercase">Demo image</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {views.map((view, i) => (
          <button
            key={view.label}
            type="button"
            onClick={() => setActive(i)}
            className={`relative aspect-[4/3] overflow-hidden border bg-[#e8e2d7] transition ${active === i ? "border-forest/50 ring-1 ring-forest/20" : "border-border hover:border-forest/25"}`}
            aria-label={`Show ${view.label}`}
            aria-pressed={active === i}
          >
            <Image src={view.src} alt="" fill className={`object-cover ${i === 1 ? "scale-125" : i === 2 ? "scale-110 saturate-[0.8]" : ""}`} sizes="20vw" />
            <span className="absolute inset-x-0 bottom-0 bg-forest/55 px-2 py-1.5 font-mono text-[8px] tracking-[0.1em] text-ivory uppercase">
              {view.label}
            </span>
          </button>
        ))}
      </div>
      <p className="text-[11px] leading-5 text-muted">Illustrative gallery. Real product photography would replace these views.</p>
    </div>
  );
}
