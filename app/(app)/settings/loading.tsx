export default function SettingsLoading() {
  return (
    <section aria-busy="true" role="status" className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-4 px-4 pt-6 pb-8 animate-fade-in">
      <span className="sr-only">Loading…</span>
      <header className="rounded-3xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-6">
        <div className="h-2 w-24 animate-pulse rounded-full bg-parchment" />
        <div className="mt-2 h-6 w-28 animate-pulse rounded-full bg-parchment" />
        <div className="mt-2 h-4 w-full max-w-xs animate-pulse rounded-full bg-parchment" />
      </header>

      <div className="h-3 w-16 animate-pulse rounded-full bg-parchment" />

      <div className="overflow-hidden rounded-3xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8]">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 p-4 ${i > 0 ? "border-t border-wood/50" : ""}`}
          >
            <div className="h-9 w-9 flex-shrink-0 animate-pulse rounded-full bg-parchment" />
            <div className="min-w-0 flex-1 space-y-2">
              <div className="h-4 w-32 animate-pulse rounded-full bg-parchment" />
              <div className="h-3 w-48 animate-pulse rounded-full bg-parchment" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
