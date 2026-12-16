import type { Metadata } from "next";
import { Suspense } from "react";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { SearchView } from "@/components/commerce/search-view";

export const metadata: Metadata = {
  alternates: { canonical: "/search" },
  title: "Search materials",
  description: "Search the curated Githara showcase catalogue locally in your browser.",
  robots: { index: false, follow: false },
};

export default function SearchPage() {
  return (
    <StorefrontShell>
      <Suspense
        fallback={
          <div className="container-editorial text-muted py-20 text-sm">Loading search…</div>
        }
      >
        <SearchView />
      </Suspense>
    </StorefrontShell>
  );
}
