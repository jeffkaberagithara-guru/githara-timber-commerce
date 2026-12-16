import type { ReactNode } from "react";

export function PageIntro({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <section className="border-border bg-ivory border-b">
      <div className="container-editorial grid gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:items-end lg:py-20">
        <div className="lg:col-span-7">
          <p className="editorial-label text-walnut flex items-center gap-3">
            <span className="bg-copper inline-block h-px w-8" />
            {eyebrow}
          </p>
          <h1 className="font-display text-forest mt-5 max-w-3xl text-4xl leading-[0.95] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
        </div>
        <div className="lg:col-span-5">
          <p className="text-muted max-w-md text-[15px] leading-7 lg:ml-auto">{description}</p>
          {actions ? (
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:justify-end">{actions}</div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
