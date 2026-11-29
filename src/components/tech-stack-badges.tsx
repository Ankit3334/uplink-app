import { cn } from "@/src/lib/utils";

/** Compact technology pills shared by the feed, threads and public profiles. */
export function TechStackBadges({
  stack,
  compact = false,
  className,
}: {
  stack: string[] | null | undefined;
  compact?: boolean;
  className?: string;
}) {
  const items = (stack ?? []).filter(Boolean).slice(0, 12);
  if (items.length === 0) return null;

  const visible = compact ? items.slice(0, 4) : items;
  const overflow = items.length - visible.length;

  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {visible.map((tech, index) => (
        <span
          key={`${tech}-${index}`}
          className={cn(
            "rounded-none border-2 border-black dark:border-white bg-white dark:bg-black text-black/90 dark:text-white/90",
            compact ? "px-2 py-0.5 text-xl" : "px-3 py-1 text-xl",
          )}
        >
          {tech}
        </span>
      ))}
      {overflow > 0 ? (
        <span className="rounded-none border-2 border-black dark:border-white bg-white dark:bg-black px-2 py-0.5 font-mono text-xl text-black/75 dark:text-white/75">
          +{overflow}
        </span>
      ) : null}
    </div>
  );
}
