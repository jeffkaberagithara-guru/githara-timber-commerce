import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-ivory">
      <div className="container-editorial flex min-h-screen items-center py-16">
        <div className="max-w-xl">
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">404 / Not found</p>
          <h1 className="font-display mt-5 text-4xl tracking-[-0.03em] text-forest sm:text-5xl">This page isn’t in the collection.</h1>
          <p className="mt-5 text-[15px] leading-7 text-muted">
            The link may be outdated, or the page may not exist. Explore the curated material showcase instead.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/">Go home</Button>
            <Button href="/shop" variant="secondary">Browse materials</Button>
          </div>
          <Link href="/search" className="mt-6 inline-block text-sm font-semibold text-forest underline decoration-copper/40 underline-offset-4">Search the catalogue</Link>
        </div>
      </div>
    </main>
  );
}
