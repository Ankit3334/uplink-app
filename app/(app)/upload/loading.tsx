export default function UploadLoading() {
  return (
    <section aria-busy="true" role="status" className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-4 px-4 pt-6 pb-8 animate-fade-in">
      <span className="sr-only">Loading…</span>
      <header className="border-b border-wood/50 pb-4">
        <div className="h-2 w-24 animate-pulse rounded-full bg-parchment" />
        <div className="mt-2 h-6 w-28 animate-pulse rounded-full bg-parchment" />
        <div className="mt-2 h-4 w-full max-w-xs animate-pulse rounded-full bg-parchment" />
      </header>

      <div className="grid grid-cols-2 gap-2">
        {Array.from({ length: 2 }).map((_, i) => (
          <div
            key={i}
            className="h-12 animate-pulse rounded-full border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8]"
          />
        ))}
      </div>

      <div className="h-6 w-20 animate-pulse rounded-full bg-parchment" />

      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-8 w-20 animate-pulse rounded-full bg-parchment"
          />
        ))}
      </div>

      <div className="aspect-square w-full animate-pulse rounded-full border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8]" />

      <div className="h-32 w-full animate-pulse rounded-full border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8]" />

      <div className="h-12 w-full animate-pulse rounded-full bg-parchment" />
    </section>
  );
}
