import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main id="main-content" className="bg-ivory min-h-screen">
      <div className="container-editorial flex min-h-screen items-center py-16">
        <div className="max-w-xl">
          <p className="text-muted font-mono text-[10px] tracking-[0.16em] uppercase">
            404 / Not found
          </p>
          <h1 className="font-display text-forest mt-5 text-4xl tracking-[-0.03em] sm:text-5xl">
            This page isn’t in the collection.
          </h1>
          <p className="text-muted mt-5 text-[15px] leading-7">
            The link may be outdated, or the page may not exist. Explore the curated material
            showcase instead.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/">Go home</Button>
            <Button href="/shop" variant="secondary">
              Browse materials
            </Button>
          </div>
          <Link
            href="/search"
            className="text-forest decoration-copper/40 mt-6 inline-block text-sm font-semibold underline underline-offset-4"
          >
            Search the catalogue
          </Link>
        </div>
      </div>
    </main>
  );
}
