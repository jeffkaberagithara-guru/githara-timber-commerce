import type { ReactNode } from "react";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function StorefrontShell({ children }: { children: ReactNode }) {
  return (
    <div className="bg-ivory flex min-h-screen flex-col">
      <SiteHeader />
      <main id="main-content" className="page-enter flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
