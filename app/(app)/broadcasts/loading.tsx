export default function BroadcastsLoading() {
  return (
    <section aria-busy="true" role="status" className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-4 px-4 pt-6 pb-8 animate-fade-in">
      <span className="sr-only">Loading…</span>
      <header className="border-b border-wood/50 pb-4">
        <div className="h-2 w-24 animate-pulse rounded-full bg-parchment" />
        <div className="mt-2 h-6 w-40 animate-pulse rounded-full bg-parchment" />
        <div className="mt-2 h-4 w-full max-w-xs animate-pulse rounded-full bg-parchment" />
      </header>

      <div className="rounded-3xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-6">
        <div className="h-2 w-36 animate-pulse rounded-full bg-parchment" />
        <div className="mt-4 h-4 w-full animate-pulse rounded-full bg-parchment" />
        <div className="mt-2 h-4 w-4/5 animate-pulse rounded-full bg-parchment" />
        <div className="mt-5 h-10 w-full animate-pulse rounded-full bg-parchment" />
      </div>

      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="rounded-3xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-6"
        >
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 animate-pulse rounded-full bg-parchment" />
            <div className="h-4 w-24 animate-pulse rounded-full bg-parchment" />
            <div className="ml-auto h-3 w-16 animate-pulse rounded-full bg-parchment" />
          </div>
          <div className="mt-4 h-4 w-full animate-pulse rounded-full bg-parchment" />
          <div className="mt-2 h-4 w-2/3 animate-pulse rounded-full bg-parchment" />
        </div>
      ))}
    </section>
  );
}
