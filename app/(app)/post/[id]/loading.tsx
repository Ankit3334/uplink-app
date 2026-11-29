export default function Loading() {
  return (
    <section aria-busy="true" role="status" className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-6 px-4 pb-8 pt-6 animate-fade-in">
      <span className="sr-only">Loading…</span>
      <div className="flex items-center gap-3 border-b border-black/50 dark:border-white/50 pb-3">
        <div className="h-9 w-20 animate-pulse rounded-none bg-white dark:bg-black" />
        <div className="ml-auto h-3 w-28 animate-pulse rounded-none bg-white dark:bg-black" />
      </div>

      <article className="flex flex-col gap-4 border-b border-black/50 dark:border-white/50 py-4">
        <div className="flex items-center gap-3 px-4">
          <div className="h-9 w-9 flex-shrink-0 animate-pulse rounded-full bg-white dark:bg-black" />
          <div className="h-4 w-28 animate-pulse rounded-none bg-white dark:bg-black" />
          <div className="ml-auto h-3 w-20 animate-pulse rounded-none bg-white dark:bg-black" />
        </div>
        <div className="h-5 w-20 animate-pulse rounded-none bg-white dark:bg-black" />
        <div className="aspect-square w-full animate-pulse bg-white dark:bg-black" />
        <div className="flex flex-col gap-2 px-4">
          <div className="h-3 w-20 animate-pulse rounded-none bg-white dark:bg-black" />
          <div className="h-4 w-full animate-pulse rounded-none bg-white dark:bg-black" />
          <div className="h-4 w-4/5 animate-pulse rounded-none bg-white dark:bg-black" />
        </div>
        <div className="h-10 w-36 animate-pulse rounded-full bg-white dark:bg-black" />
      </article>

      <div>
        <div className="mb-3 flex items-center justify-between border-b border-black/50 dark:border-white/50 pb-3">
          <div className="h-3 w-20 animate-pulse rounded-none bg-white dark:bg-black" />
          <div className="h-3 w-8 animate-pulse rounded-none bg-white dark:bg-black" />
        </div>
        <div className="flex flex-col gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-start gap-3 py-3">
              <div className="h-9 w-9 flex-shrink-0 animate-pulse rounded-full bg-white dark:bg-black" />
              <div className="flex-1 space-y-2 pt-1">
                <div className="h-4 w-full animate-pulse rounded-none bg-white dark:bg-black" />
                <div className="h-4 w-5/6 animate-pulse rounded-none bg-white dark:bg-black" />
                <div className="h-3 w-20 animate-pulse rounded-none bg-white dark:bg-black" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
