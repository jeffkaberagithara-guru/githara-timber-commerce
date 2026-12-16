"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/cart/cart-provider";
import { Button, type ButtonVariant } from "@/components/ui/button";

export function AddToCartForm({
  slug,
  label = "Add to demo bag",
  quantity = 1,
  variant = "primary",
  className,
}: {
  slug: string;
  label?: string;
  quantity?: number;
  variant?: ButtonVariant;
  className?: string;
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <div className={className}>
      <Button
        type="button"
        variant={variant}
        size="md"
        className="w-full"
        onClick={() => {
          addItem(slug, quantity);
          setAdded(true);
          if (timerRef.current !== null) window.clearTimeout(timerRef.current);
          timerRef.current = window.setTimeout(() => {
            setAdded(false);
            timerRef.current = null;
          }, 1200);
        }}
      >
        {added ? "Added to demo bag" : label}
      </Button>
    </div>
  );
}
