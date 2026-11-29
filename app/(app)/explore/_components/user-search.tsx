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
      <div className="rounded-xl flex items-center border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-3 py-2.5 focus-within:border-wood">
        <Search size={16} className="mr-2 flex-shrink-0 text-ink/60" />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          onFocus={() => {
            if (results.length > 0 || query.trim()) setOpen(true);
          }}
          placeholder="SEARCH NODES // USERNAME OR DISPLAY NAME"
          className="w-full bg-transparent font-retro text-xl uppercase tracking-[0.08em] text-ink outline-none placeholder:text-ink/60"
        />
      </div>

      {open ? (
        <div className="rounded-xl absolute left-0 right-0 top-full z-30 mt-1 border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8]">
          {loading ? (
            <div className="px-3 py-3 font-retro text-xl uppercase tracking-[0.12em] text-ink/60">
              Scanning nodes...
            </div>
          ) : results.length === 0 ? (
            <div className="px-3 py-3 font-retro text-xl uppercase tracking-[0.12em] text-ink/60">
              No matching nodes
            </div>
          ) : (
            <ul>
              {results.map((u, idx) => (
                <li key={u.id} className={idx > 0 ? "border-t border-wood/50" : ""}>
                  <Link
                    href={`/u/${u.username}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 transition-colors hover:bg-parchment"
                  >
                    <div className="rounded-full flex h-8 w-8 flex-shrink-0 items-center justify-center border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] text-ink/75">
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
                      <p className="truncate font-retro text-xl uppercase tracking-[0.1em] text-ink">
                        @{u.username}
                      </p>
                      <p className="truncate font-retro text-xl uppercase tracking-[0.08em] text-ink/60">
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
