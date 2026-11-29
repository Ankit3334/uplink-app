export default function ExploreLoading() {
  return (
    <section aria-busy="true" role="status" className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-4 px-4 pt-6 pb-8 animate-fade-in">
      <span className="sr-only">Loading…</span>
      <header className="border-b border-black/50 dark:border-white/50 pb-4">
        <div className="h-2 w-24 animate-pulse rounded-none bg-white dark:bg-black" />
        <div className="mt-2 h-6 w-32 animate-pulse rounded-none bg-white dark:bg-black" />
        <div className="mt-2 h-4 w-full max-w-xs animate-pulse rounded-none bg-white dark:bg-black" />
      </header>

      <div className="h-10 w-full animate-pulse rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black" />

      <div>
        <div className="mb-3 flex items-center justify-between">
          <div className="h-3 w-24 animate-pulse rounded-none bg-white dark:bg-black" />
          <div className="h-3 w-16 animate-pulse rounded-none bg-white dark:bg-black" />
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-5">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className="aspect-square animate-pulse border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
