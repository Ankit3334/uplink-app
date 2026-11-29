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
        "my-4 overflow-hidden rounded-3xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8]",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-wood/50 px-3 py-2 font-mono text-xl uppercase tracking-[0.16em] text-ink/60">
        <span>Code</span>
        {language ? <span className="normal-case">{language}</span> : null}
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xl leading-relaxed text-ink/90">
        <code>{source}</code>
      </pre>
    </div>
  );
}
