import type { Metadata } from "next";
import { StorefrontShell } from "@/components/layout/storefront-shell";
import { SavedView } from "@/components/commerce/saved-view";

export const metadata: Metadata = {
  alternates: { canonical: "/saved" },
  title: "Saved materials",
  description:
    "A local, in-browser shortlist of showcase materials. No account, no server sync, no personal data.",
  robots: { index: false, follow: false },
};

export default function SavedPage() {
  return (
    <StorefrontShell>
      <SavedView />
    </StorefrontShell>
  );
}
