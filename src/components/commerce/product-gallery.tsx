"use client";

import Image from "next/image";
import { useState } from "react";

const views = [
  { label: "Full surface", position: "center", scale: "scale-100" },
  { label: "Grain detail", position: "50% 45%", scale: "scale-[1.65]" },
  { label: "Surface edge", position: "80% 80%", scale: "scale-[1.3]" },
] as const;

export function ProductGallery({ name, image }: { name: string; image: string }) {
  const [active, setActive] = useState(0);

  return (
    <div className="space-y-4">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#e8e2d7] sm:aspect-[4/3]">
        <Image
          src={image}
          alt={`${name} — material photograph (Unsplash)`}
          fill
          priority
          className={`object-cover transition-transform duration-500 ${views[active].scale}`}
          style={{ objectPosition: views[active].position }}
          sizes="(max-width: 1024px) 100vw, 58vw"
        />
        <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
          <div className="bg-forest/78 border border-white/20 px-3 py-2 backdrop-blur-sm">
            <p className="text-oak font-mono text-[9px] tracking-[0.14em] uppercase">
              Photography via Unsplash
            </p>
          </div>
        </div>
        <p className="bg-ivory/90 text-forest absolute bottom-4 left-4 px-3 py-1.5 font-mono text-[10px] tracking-[0.1em] uppercase">
          FIG — {name}
        </p>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {views.map((view, index) => (
          <button
            key={view.label}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Show ${view.label}`}
            aria-pressed={active === index}
            className={`relative aspect-[4/3] overflow-hidden border bg-[#e8e2d7] transition ${
              active === index
                ? "border-forest/50 ring-forest/20 ring-1"
                : "border-border hover:border-forest/25"
            }`}
          >
            <Image
              src={image}
              alt=""
              fill
              className={`object-cover ${view.scale}`}
              style={{ objectPosition: view.position }}
              sizes="18vw"
            />
            <span className="bg-forest/60 text-ivory absolute inset-x-0 bottom-0 px-2 py-1.5 font-mono text-[8px] tracking-[0.1em] uppercase">
              {view.label}
            </span>
          </button>
        ))}
      </div>
      <p className="text-muted text-[11px] leading-5">
        Showcase gallery: real material/interior photography from Unsplash, shown as a visual
        reference for this demo. It is not a certified photo of the exact product record.
      </p>
    </div>
  );
}
