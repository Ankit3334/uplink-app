"use client";

import { useState, useTransition, type ReactNode } from "react";
import { BriefcaseBusiness, Check, MapPin } from "lucide-react";
import { setOpenToWork } from "@/app/actions/professional";
import { triggerHaptic } from "@/src/lib/utils";

function Avatar({ src, name }: { src: string | null; name: string }) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={`${name} avatar`}
        className="h-24 w-24 rounded-full border-4 border-white dark:border-black object-cover shadow-xl"
      />
    );
  }

  return (
    <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white dark:border-black bg-white dark:bg-black text-2xl font-semibold text-black/90 dark:text-white/90 shadow-xl">
      {name.slice(0, 1).toUpperCase()}
    </div>
  );
}

export function ProfileHero({
  name,
  username,
  avatarUrl,
  headline,
  location,
  openToWork,
  connectionsCount,
  isSelf,
  action,
}: {
  name: string;
  username: string;
  avatarUrl: string | null;
  headline: string;
  location: string | null;
  openToWork: boolean;
  connectionsCount: number;
  isSelf: boolean;
  action?: ReactNode;
}) {
  const [isOpenToWork, setIsOpenToWork] = useState(openToWork);
  const [, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const toggleOpenToWork = () => {
    triggerHaptic();
    const next = !isOpenToWork;
    setIsOpenToWork(next);
    setError(null);
    startTransition(async () => {
      const result = await setOpenToWork(next);
      if (result.error) {
        setIsOpenToWork(!next);
        setError(result.error);
      }
    });
  };

  return (
    <section className="overflow-hidden rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black shadow-2xl shadow-black/40">
      <div className="h-24 bg-gradient-to-br from-retro-card via-retro-card to-retro-bg" />

      <div className="px-5 pb-5">
        <div className="-mt-10 flex items-end justify-between gap-3">
          <Avatar src={avatarUrl} name={name} />
          {action ? <div className="pb-1">{action}</div> : null}
        </div>

        <div className="mt-4">
          <h1 className="font-retro text-xl md:text-2xl text-black dark:text-white">
            {name}
          </h1>
          <p className="mt-0.5 text-xl text-black/75 dark:text-white/75">@{username}</p>
          <p className="mt-3 flex items-center gap-2 text-xl font-medium leading-relaxed text-black dark:text-white">
            <BriefcaseBusiness size={16} strokeWidth={1.8} className="text-black/60 dark:text-white/60" />
            {headline}
          </p>
          {location ? (
            <p className="mt-2 flex items-center gap-2 text-xl text-black/75 dark:text-white/75">
              <MapPin size={16} strokeWidth={1.8} className="text-black/60 dark:text-white/60" />
              {location}
            </p>
          ) : null}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {isSelf ? (
            <button
              type="button"
              onClick={toggleOpenToWork}
              aria-pressed={isOpenToWork}
              className={
                isOpenToWork
                  ? "inline-flex items-center gap-2 rounded-none border-2 border-black/50 dark:border-white/50 bg-black/10 dark:bg-white/10 px-3 py-1.5 text-xl font-medium text-black dark:text-white transition-colors hover:bg-black/20 dark:hover:bg-white/20 disabled:opacity-60"
                  : "inline-flex items-center gap-2 rounded-none border-2 border-black dark:border-white bg-white dark:bg-black px-3 py-1.5 text-xl font-medium text-black/90 dark:text-white/90 transition-colors hover:bg-white dark:hover:bg-black disabled:opacity-60"
              }
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${isOpenToWork ? "bg-black dark:bg-white" : "bg-black dark:bg-white"}`}
              />
              Open to Work
              {isOpenToWork ? <Check size={12} strokeWidth={2.2} /> : null}
            </button>
          ) : isOpenToWork ? (
            <span className="inline-flex items-center gap-2 rounded-none border-2 border-black/50 dark:border-white/50 bg-black/10 dark:bg-white/10 px-3 py-1.5 text-xl font-medium text-black dark:text-white">
              <span className="h-1.5 w-1.5 rounded-full bg-black dark:bg-white" />
              Open to Work
            </span>
          ) : null}

          <span className="rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black px-3 py-1.5 text-xl text-black/75 dark:text-white/75">
            {connectionsCount} connection{connectionsCount === 1 ? "" : "s"}
          </span>
        </div>

        {error ? <p className="mt-2 text-xl text-red-700 dark:text-red-700 dark:text-red-300">{error}</p> : null}
      </div>
    </section>
  );
}
