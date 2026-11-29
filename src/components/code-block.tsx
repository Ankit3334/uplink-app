import { cn, stripCodeFences } from "@/src/lib/utils";

/** Lightweight code snippet renderer with a compact, static header. */
export function CodeBlock({
  code,
  language,
  className,
}: {
  code: string;
  language?: string | null;
  className?: string;
}) {
  const source = stripCodeFences(code);

  return (
    <div
      className={cn(
        "my-4 overflow-hidden rounded-none border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-black/50 dark:border-white/50 px-3 py-2 font-mono text-xl uppercase tracking-[0.16em] text-black/60 dark:text-white/60">
        <span>Code</span>
        {language ? <span className="normal-case">{language}</span> : null}
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xl leading-relaxed text-black/90 dark:text-white/90">
        <code>{source}</code>
      </pre>
    </div>
  );
}
