"use client";

import { Heart } from "lucide-react";
import { useCart } from "@/components/cart/cart-provider";
import { cn } from "@/lib/utils";

export function SavedButton({
  slug,
  name,
  className,
  tone = "light",
}: {
  slug: string;
  name: string;
  className?: string;
  tone?: "light" | "dark";
}) {
  const { isSaved, toggleSaved } = useCart();
  const saved = isSaved(slug);

  return (
    <button
      type="button"
      onClick={() => toggleSaved(slug)}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from saved materials` : `Save ${name} for later`}
      className={cn(
        "inline-flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-sm transition-colors",
        tone === "light"
          ? "bg-ivory/90 text-forest border-white/40 hover:bg-white"
          : "border-border text-forest hover:border-forest/30 bg-white",
        saved && "text-copper",
        className,
      )}
    >
      <Heart className={cn("h-4 w-4", saved && "fill-current")} strokeWidth={1.6} aria-hidden />
    </button>
  );
}
