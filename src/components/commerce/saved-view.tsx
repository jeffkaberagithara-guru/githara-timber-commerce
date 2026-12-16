"use client";

import Link from "next/link";
import { useCart } from "@/components/cart/cart-provider";
import { ProductCard } from "@/components/commerce/product-card";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";
import { products } from "@/domain/catalog";

export function SavedView() {
  const { savedSlugs, clearSaved } = useCart();
  const savedProducts = products.filter((product) => savedSlugs.includes(product.slug));

  return (
    <>
      <PageIntro
        eyebrow="Saved materials"
        title="A shortlist, kept on this device."
        description="Saved materials are stored locally in your browser for this showcase. Nothing is sent to a server, and clearing your browser data removes them."
        actions={
          savedProducts.length > 0 ? (
            <Button type="button" variant="secondary" onClick={clearSaved}>
              Clear shortlist
            </Button>
          ) : undefined
        }
      />

      <section className="container-editorial py-12 sm:py-16">
        <h2 className="sr-only">Saved materials</h2>
        {savedProducts.length > 0 ? (
          <div className="grid gap-x-5 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
            {savedProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <div className="border-border max-w-xl border bg-[#fbf9f4] p-8">
            <p className="font-display text-forest text-2xl">Nothing saved yet.</p>
            <p className="text-muted mt-3 text-sm leading-6">
              Tap the bookmark icon on any material to add it to this local shortlist. It is a
              design demonstration, not an account or wishlist synced to a server.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button href="/shop">Explore the collection</Button>
              <Button href="/journal" variant="secondary">
                Read the journal
              </Button>
            </div>
            <p className="text-muted mt-5 text-[11px] leading-5">
              Prefer a keyboard route? Search the catalogue at{" "}
              <Link
                href="/search"
                className="text-forest decoration-copper/40 font-semibold underline underline-offset-4"
              >
                /search
              </Link>
              .
            </p>
          </div>
        )}
      </section>
    </>
  );
}
