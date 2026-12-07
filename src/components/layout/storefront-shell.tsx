import type { ReactNode } from "react";
import { readCart } from "@/server/cart";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export async function StorefrontShell({ children }: { children: ReactNode }) {
  const cart = await readCart().catch(() => ({ itemCount: 0 }));
  return (
    <div className="flex min-h-screen flex-col bg-ivory">
      <SiteHeader cartCount={cart.itemCount} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
