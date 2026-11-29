export default function UploadLoading() {
  return (
    <section aria-busy="true" role="status" className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-4 px-4 pt-6 pb-8 animate-fade-in">
      <span className="sr-only">Loading…</span>
      <header className="border-b border-black/50 dark:border-white/50 pb-4">
        <div className="h-2 w-24 animate-pulse rounded-none bg-white dark:bg-black" />
        <div className="mt-2 h-6 w-28 animate-pulse rounded-none bg-white dark:bg-black" />
        <div className="mt-2 h-4 w-full max-w-xs animate-pulse rounded-none bg-white dark:bg-black" />
      </header>

      <div className="grid grid-cols-2 gap-2">
        {Array.from({ length: 2 }).map((_, i) => (
          <div
            key={i}
            className="h-12 animate-pulse rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black"
          />
        ))}
      </div>

      <div className="h-6 w-20 animate-pulse rounded-none bg-white dark:bg-black" />

      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-8 w-20 animate-pulse rounded-full bg-white dark:bg-black"
          />
        ))}
      </div>

      <div className="aspect-square w-full animate-pulse rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black" />

      <div className="h-32 w-full animate-pulse rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black" />

      <div className="h-12 w-full animate-pulse rounded-none bg-white dark:bg-black" />
    </section>
  );
}
