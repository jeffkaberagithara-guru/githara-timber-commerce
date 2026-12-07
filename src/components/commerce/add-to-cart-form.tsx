"use client";

import { useState } from "react";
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
  pendingLabel?: string;
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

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
          window.setTimeout(() => setAdded(false), 1200);
        }}
      >
        {added ? "Added to demo bag" : label}
      </Button>
    </div>
  );
}
