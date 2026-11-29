import { UploadClient } from "./_components/upload-client";

export default function UplinkPage() {
  return (
    <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-4 px-4 pt-6 pb-8 animate-fade-in-up">
      <header className="rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black p-4">
        <p className="eyebrow">
          Channel // 03
        </p>
        <h1 className="page-title">
          Uplink
        </h1>
        <p className="page-subtitle">
          System Transmission Console // Prepare payload for broadcast.
        </p>
      </header>

      <div className="border-t border-black/50 dark:border-white/50 pt-4">
        <UploadClient />
      </div>
    </section>
  );
}
