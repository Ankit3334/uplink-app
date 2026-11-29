export default function Loading() {
  return (
    <section aria-busy="true" role="status" className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-5 px-4 pt-6 pb-8 animate-fade-in">
      <span className="sr-only">Loading…</span>
      <header className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="h-2 w-32 animate-pulse rounded-full bg-parchment" />
          <div className="mt-2 h-7 w-44 animate-pulse rounded-full bg-parchment" />
          <div className="mt-2 h-4 w-full max-w-xs animate-pulse rounded-full bg-parchment" />
        </div>
        <div className="h-9 w-9 animate-pulse rounded-full bg-parchment" />
      </header>

      <div className="rounded-3xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-6">
        <div className="flex items-start gap-5">
          <div className="h-24 w-24 flex-shrink-0 animate-pulse rounded-full bg-parchment" />
          <div className="flex-1 space-y-3 pt-1">
            <div className="h-5 w-40 animate-pulse rounded-full bg-parchment" />
            <div className="h-4 w-56 animate-pulse rounded-full bg-parchment" />
            <div className="h-4 w-full max-w-sm animate-pulse rounded-full bg-parchment" />
            <div className="h-3 w-24 animate-pulse rounded-full bg-parchment" />
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-6">
        <div className="h-4 w-16 animate-pulse rounded-full bg-parchment" />
        <div className="mt-4 h-4 w-full animate-pulse rounded-full bg-parchment" />
        <div className="mt-2 h-4 w-2/3 animate-pulse rounded-full bg-parchment" />
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="rounded-3xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-6"
          >
            <div className="h-2 w-20 animate-pulse rounded-full bg-parchment" />
            <div className="mt-3 h-7 w-12 animate-pulse rounded-full bg-parchment" />
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-6">
        <div className="h-3 w-32 animate-pulse rounded-full bg-parchment" />
        <div className="mt-4 h-6 w-24 animate-pulse rounded-full bg-parchment" />
        <div className="mt-4 h-4 w-full animate-pulse rounded-full bg-parchment" />
        <div className="mt-2 h-4 w-3/4 animate-pulse rounded-full bg-parchment" />
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between border-b border-wood/50 pb-3">
          <div className="h-4 w-24 animate-pulse rounded-full bg-parchment" />
          <div className="h-3 w-16 animate-pulse rounded-full bg-parchment" />
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-5">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className="rounded-3xl aspect-square animate-pulse border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
