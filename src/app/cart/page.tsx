import type { Metadata } from "next";
import { CartView } from "@/components/commerce/cart-view";
import { StorefrontShell } from "@/components/layout/storefront-shell";

export const metadata: Metadata = {
  alternates: { canonical: "/cart" },
  title: "Demo bag",
  description:
    "A temporary in-browser demo bag for the Githara showcase. No order, payment, or personal-data collection.",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return (
    <StorefrontShell>
      <CartView />
    </StorefrontShell>
  );
}
