export default function MessagesLoading() {
  return (
    <section aria-busy="true" role="status" className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-4 px-4 pt-6 pb-8 animate-fade-in">
      <span className="sr-only">Loading…</span>
      <header className="border-b border-wood/50 pb-4">
        <div className="h-2 w-24 animate-pulse rounded-full bg-parchment" />
        <div className="mt-2 h-6 w-36 animate-pulse rounded-full bg-parchment" />
        <div className="mt-2 h-4 w-full max-w-xs animate-pulse rounded-full bg-parchment" />
      </header>

      <div className="h-10 w-full animate-pulse rounded-full border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8]" />

      <div className="flex flex-col overflow-hidden rounded-3xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8]">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 p-4 ${i > 0 ? "border-t border-wood/50" : ""}`}
          >
            <div className="h-11 w-11 flex-shrink-0 animate-pulse rounded-full bg-parchment" />
            <div className="min-w-0 flex-1 space-y-2">
              <div className="h-4 w-2/3 animate-pulse rounded-full bg-parchment" />
              <div className="h-3 w-1/3 animate-pulse rounded-full bg-parchment" />
              <div className="h-4 w-4/5 animate-pulse rounded-full bg-parchment" />
            </div>
            <div className="h-4 w-4 animate-pulse rounded-full bg-parchment" />
          </div>
        ))}
      </div>
    </section>
  );
}
