export default function SettingsLoading() {
  return (
    <section aria-busy="true" role="status" className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-4 px-4 pt-6 pb-8 animate-fade-in">
      <span className="sr-only">Loading…</span>
      <header className="rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black p-6">
        <div className="h-2 w-24 animate-pulse rounded-none bg-white dark:bg-black" />
        <div className="mt-2 h-6 w-28 animate-pulse rounded-none bg-white dark:bg-black" />
        <div className="mt-2 h-4 w-full max-w-xs animate-pulse rounded-none bg-white dark:bg-black" />
      </header>

      <div className="h-3 w-16 animate-pulse rounded-none bg-white dark:bg-black" />

      <div className="overflow-hidden rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 p-4 ${i > 0 ? "border-t border-black/50 dark:border-white/50" : ""}`}
          >
            <div className="h-9 w-9 flex-shrink-0 animate-pulse rounded-none bg-white dark:bg-black" />
            <div className="min-w-0 flex-1 space-y-2">
              <div className="h-4 w-32 animate-pulse rounded-none bg-white dark:bg-black" />
              <div className="h-3 w-48 animate-pulse rounded-none bg-white dark:bg-black" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
