export default function SavedLoading() {
  return (
    <section aria-busy="true" role="status" className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-4 px-4 pt-6 pb-8 animate-fade-in">
      <span className="sr-only">Loading…</span>
      <header className="rounded-3xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-6">
        <div className="h-2 w-24 animate-pulse rounded-full bg-parchment" />
        <div className="mt-2 h-6 w-36 animate-pulse rounded-full bg-parchment" />
        <div className="mt-2 h-4 w-full max-w-xs animate-pulse rounded-full bg-parchment" />
      </header>

      <div className="h-5 w-20 animate-pulse rounded-full bg-parchment" />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-5">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="rounded-3xl aspect-square animate-pulse border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8]"
          />
        ))}
      </div>
    </section>
  );
}
