export default function MessageRoomLoading() {
  return (
    <section aria-busy="true" role="status" className="mx-auto flex h-[calc(100vh-10rem)] min-h-[32rem] w-full max-w-6xl flex-col px-4 pt-4 animate-fade-in">
      <span className="sr-only">Loading…</span>
      <header className="mb-3 rounded-3xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-3">
        <div className="flex items-center gap-3">
          <div className="h-9 w-16 animate-pulse rounded-full bg-parchment" />
          <div className="h-9 w-9 animate-pulse rounded-full bg-parchment" />
          <div className="min-w-0 flex-1 space-y-2">
            <div className="h-4 w-28 animate-pulse rounded-full bg-parchment" />
            <div className="h-3 w-20 animate-pulse rounded-full bg-parchment" />
          </div>
        </div>
      </header>

      <div className="relative min-h-0 flex-1 rounded-xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-3">
        <div className="flex h-full flex-col gap-3">
          <div className="h-12 w-3/4 animate-pulse rounded-full bg-parchment" />
          <div className="ml-auto h-12 w-2/3 animate-pulse rounded-full bg-parchment" />
          <div className="h-12 w-2/3 animate-pulse rounded-full bg-parchment" />
          <div className="ml-auto h-12 w-1/2 animate-pulse rounded-full bg-parchment" />
          <div className="mt-auto h-11 w-full animate-pulse rounded-full bg-parchment" />
        </div>
      </div>
    </section>
  );
}
