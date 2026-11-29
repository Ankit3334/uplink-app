import Link from "next/link";
import type { ReactNode } from "react";

const TOKEN_REGEX = /(https?:\/\/[^\s<]+|@[a-zA-Z0-9_]+|#[a-zA-Z0-9_]+)/g;

export function parseRichText(text: string): ReactNode[] {
  const parts = text.split(TOKEN_REGEX);
  return parts.map((part, i) => {
    if (!part) return <span key={i} />;

    if (/^https?:\/\/[^\s<]+$/.test(part)) {
      const href = part.replace(/[),.;!?]+$/g, "");
      const trailing = part.slice(href.length);
      return (
        <span key={i}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-black dark:text-white underline underline-offset-2 transition-colors duration-200 ease-out hover:text-black dark:hover:text-white"
          >
            {href}
          </a>
          {trailing}
        </span>
      );
    }

    if (/^@[a-zA-Z0-9_]+$/.test(part)) {
      const username = part.slice(1);
      return (
        <Link
          key={i}
          href={`/u/${username}`}
          className="text-black dark:text-white transition-colors duration-200 ease-out hover:underline"
        >
          {part}
        </Link>
      );
    }

    if (/^#[a-zA-Z0-9_]+$/.test(part)) {
      const tag = part.slice(1);
      return (
        <Link
          key={i}
          href={`/explore?tag=${encodeURIComponent(tag)}`}
          className="text-black dark:text-white transition-colors duration-200 ease-out hover:underline"
        >
          {part}
        </Link>
      );
    }

    return <span key={i}>{part}</span>;
  });
}

// Back-compat alias used by existing code
export function renderTextWithLinks(text: string): ReactNode[] {
  return parseRichText(text);
}
