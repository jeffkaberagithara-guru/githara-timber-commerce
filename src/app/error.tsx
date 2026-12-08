"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen bg-ivory">
      <div className="container-editorial flex min-h-screen items-center py-16">
        <div className="max-w-xl">
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">Something went wrong</p>
          <h1 className="font-display mt-5 text-4xl tracking-[-0.03em] text-forest sm:text-5xl">This view couldn’t load.</h1>
          <p className="mt-5 text-[15px] leading-7 text-muted">
            This is a public showcase. You can retry, or return to the collection.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button type="button" onClick={reset}>Try again</Button>
            <Button href="/shop" variant="secondary">Browse materials</Button>
          </div>
        </div>
      </div>
    </main>
  );
}
