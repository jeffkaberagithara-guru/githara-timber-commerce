import type { Metadata } from "next";
import { Suspense } from "react";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { SearchView } from "@/components/commerce/search-view";

export const metadata: Metadata = {
  title: "Search materials",
  description: "Search the curated Githara showcase catalogue locally in your browser.",
  robots: { index: false, follow: false },
};

export default function SearchPage() {
  return (
    <StorefrontShell>
      <Suspense fallback={<div className="container-editorial py-20 text-sm text-muted">Loading search…</div>}>
        <SearchView />
      </Suspense>
    </StorefrontShell>
  );
}
