export default function Loading() {
  return (
    <section aria-busy="true" role="status" className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-5 px-4 pb-8 pt-10 animate-fade-in">
      <span className="sr-only">Loading…</span>
      <header className="border-b border-black/50 dark:border-white/50 pb-4">
        <div className="h-2 w-28 animate-pulse rounded-none bg-white dark:bg-black" />
        <div className="mt-2 h-8 w-44 animate-pulse rounded-none bg-white dark:bg-black" />
        <div className="mt-2 h-4 w-full animate-pulse rounded-none bg-white dark:bg-black" />
      </header>

      <div className="rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black p-6">
        <div className="flex items-start gap-5">
          <div className="h-24 w-24 flex-shrink-0 animate-pulse rounded-full bg-white dark:bg-black" />
          <div className="flex-1 space-y-3 pt-1">
            <div className="h-5 w-32 animate-pulse rounded-none bg-white dark:bg-black" />
            <div className="h-4 w-40 animate-pulse rounded-none bg-white dark:bg-black" />
            <div className="h-4 w-full animate-pulse rounded-none bg-white dark:bg-black" />
            <div className="h-4 w-2/3 animate-pulse rounded-none bg-white dark:bg-black" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black p-6"
          >
            <div className="h-2 w-20 animate-pulse rounded-none bg-white dark:bg-black" />
            <div className="mt-3 h-6 w-12 animate-pulse rounded-none bg-white dark:bg-black" />
          </div>
        ))}
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between border-b border-black/50 dark:border-white/50 pb-3">
          <div className="h-4 w-32 animate-pulse rounded-none bg-white dark:bg-black" />
          <div className="h-3 w-20 animate-pulse rounded-none bg-white dark:bg-black" />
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
