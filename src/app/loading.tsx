export default function Loading() {
  return (
    <div className="container-editorial py-16 sm:py-24" aria-busy="true" aria-live="polite">
      <div className="max-w-3xl animate-pulse">
        <div className="h-3 w-28 rounded bg-border/80" />
        <div className="mt-6 h-12 w-3/4 rounded bg-border/70" />
        <div className="mt-4 h-12 w-1/2 rounded bg-border/60" />
        <div className="mt-8 h-4 w-full max-w-xl rounded bg-border/60" />
        <div className="mt-3 h-4 w-5/6 max-w-lg rounded bg-border/50" />
      </div>
      <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="aspect-[4/5] rounded-sm bg-border/50" />
            <div className="mt-4 h-4 w-2/3 rounded bg-border/60" />
            <div className="mt-2 h-3 w-1/2 rounded bg-border/40" />
          </div>
        ))}
      </div>
    </div>
  );
}
