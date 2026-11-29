export default function FeedLoading() {
  return (
    <section aria-busy="true" role="status" className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 pt-6 pb-8 animate-fade-in">
      <span className="sr-only">Loading…</span>
      <header className="border-b border-wood/50 pb-4">
        <div className="h-2 w-24 animate-pulse rounded-full bg-parchment" />
        <div className="mt-2 h-7 w-44 animate-pulse rounded-full bg-parchment" />
        <div className="mt-2 h-4 w-full max-w-xs animate-pulse rounded-full bg-parchment" />
      </header>

      <div className="border-b border-wood/50 px-4 py-3">
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex w-14 flex-shrink-0 flex-col items-center gap-1.5">
              <div className="h-14 w-14 animate-pulse rounded-full bg-parchment" />
              <div className="h-2 w-10 animate-pulse rounded-full bg-parchment" />
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-3">
        {Array.from({ length: 2 }).map((_, i) => (
          <article
            key={i}
            className="rounded-3xl flex h-full flex-col gap-4 border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-4"
          >
            <div className="flex items-center gap-3 px-4">
              <div className="h-9 w-9 flex-shrink-0 animate-pulse rounded-full bg-parchment" />
              <div className="h-3 w-24 animate-pulse rounded-full bg-parchment" />
              <div className="ml-auto h-3 w-20 animate-pulse rounded-full bg-parchment" />
            </div>
            <div className="h-5 w-20 animate-pulse rounded-full bg-parchment" />
            <div className="aspect-square w-full animate-pulse bg-parchment" />
            <div className="flex flex-col gap-2 px-4">
              <div className="h-3 w-20 animate-pulse rounded-full bg-parchment" />
              <div className="h-4 w-full animate-pulse rounded-full bg-parchment" />
              <div className="h-4 w-2/3 animate-pulse rounded-full bg-parchment" />
            </div>
            <div className="h-10 w-36 animate-pulse rounded-full bg-parchment" />
          </article>
        ))}
      </div>
    </section>
  );
}
