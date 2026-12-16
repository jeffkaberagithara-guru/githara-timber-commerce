export default function Loading() {
  return (
    <main
      id="main-content"
      className="container-editorial py-16 sm:py-24"
      aria-busy="true"
      aria-live="polite"
    >
      <p className="sr-only">Loading page</p>
      <div className="max-w-3xl animate-pulse">
        <div className="bg-border/80 h-3 w-28 rounded" />
        <div className="bg-border/70 mt-6 h-12 w-3/4 rounded" />
        <div className="bg-border/60 mt-4 h-12 w-1/2 rounded" />
        <div className="bg-border/60 mt-8 h-4 w-full max-w-xl rounded" />
        <div className="bg-border/50 mt-3 h-4 w-5/6 max-w-lg rounded" />
      </div>
      <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-border/50 aspect-[4/5] rounded-sm" />
            <div className="bg-border/60 mt-4 h-4 w-2/3 rounded" />
            <div className="bg-border/40 mt-2 h-3 w-1/2 rounded" />
          </div>
        ))}
      </div>
    </main>
  );
}
