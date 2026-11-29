"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Search, Terminal } from "lucide-react";
import { searchUsers, type UserSearchResult } from "@/app/actions/search";

export function UserSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<UserSearchResult[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  useEffect(() => {
    const q = query.trim();
    if (!q) return;

    let cancelled = false;
    const t = window.setTimeout(async () => {
      setLoading(true);
      const data = await searchUsers(q);
      if (cancelled) return;
      setResults(data);
      setOpen(true);
      setLoading(false);
    }, 200);

    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [query]);

  function onQueryChange(next: string) {
    setQuery(next);
    if (!next.trim()) {
      setResults([]);
      setOpen(false);
      setLoading(false);
    }
  }

  return (
    <div ref={containerRef} className="relative">
      <div className="flex items-center border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black px-3 py-2.5 focus-within:border-black dark:focus-within:border-white">
        <Search size={16} className="mr-2 flex-shrink-0 text-black/60 dark:text-white/60" />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          onFocus={() => {
            if (results.length > 0 || query.trim()) setOpen(true);
          }}
          placeholder="SEARCH NODES // USERNAME OR DISPLAY NAME"
          className="w-full bg-transparent font-mono text-xl uppercase tracking-[0.08em] text-black dark:text-white outline-none placeholder:text-black/60 dark:placeholder:text-white/60"
        />
      </div>

      {open ? (
        <div className="absolute left-0 right-0 top-full z-30 mt-1 border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black">
          {loading ? (
            <div className="px-3 py-3 font-mono text-xl uppercase tracking-[0.12em] text-black/60 dark:text-white/60">
              Scanning nodes...
            </div>
          ) : results.length === 0 ? (
            <div className="px-3 py-3 font-mono text-xl uppercase tracking-[0.12em] text-black/60 dark:text-white/60">
              No matching nodes
            </div>
          ) : (
            <ul>
              {results.map((u, idx) => (
                <li key={u.id} className={idx > 0 ? "border-t border-black/50 dark:border-white/50" : ""}>
                  <Link
                    href={`/u/${u.username}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 transition-colors hover:bg-white dark:hover:bg-black"
                  >
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center border-2 border-black/50 dark:border-white/50 bg-white dark:bg-black text-black/75 dark:text-white/75">
                      {u.avatar_url ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={u.avatar_url}
                          alt={`${u.username} avatar`}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <Terminal size={14} strokeWidth={1.8} />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-mono text-xl uppercase tracking-[0.1em] text-black dark:text-white">
                        @{u.username}
                      </p>
                      <p className="truncate font-mono text-xl uppercase tracking-[0.08em] text-black/60 dark:text-white/60">
                        {u.display_name ?? u.username}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
