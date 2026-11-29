export default function BroadcastsPage() {
  return (
    <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-4 px-4 pt-6 pb-8 animate-fade-in-up">
      <header className="rounded-3xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] p-4">
        <p className="eyebrow">
          Channel // 02
        </p>
        <h1 className="page-title">
          Broadcasts
        </h1>
        <p className="page-subtitle">
          Ephemeral signal bursts. Placeholder channel.
        </p>
      </header>

      <div className="border-t border-wood/50 pt-4">
        <div className="u-panel u-empty py-10">
          <p className="u-empty-title">No active broadcasts</p>
          <p className="u-empty-copy">
            Broadcast relay offline. This route is reserved for future signal
            drops.
          </p>
        </div>
      </div>
    </section>
  );
}
