import { type ClassValue, clsx } from "clsx";
import Link from "next/link";
import { createElement, type ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Fire a subtle haptic tick on supported devices.
 *
 * Android/Chrome expose the Vibration API (`navigator.vibrate`). iOS Safari
 * does not, so we also check the WebKit-prefixed variant used by some hybrid
 * shells and otherwise fail silently instead of throwing on primary taps.
 */
export function triggerHaptic(): void {
  if (typeof navigator === "undefined") return;

  const nav = navigator as Navigator & {
    webkitVibrate?: (pattern: number | number[]) => boolean;
  };

  try {
    if (typeof nav.vibrate === "function") {
      nav.vibrate(10);
      return;
    }
    if (typeof nav.webkitVibrate === "function") {
      nav.webkitVibrate(10);
    }
    // Pure iOS Safari: no Vibration API available — no-op is the fallback.
  } catch {
    // Haptics are cosmetic; never let them break an interaction.
  }
}

const TOKEN_REGEX = /(https?:\/\/[^\s<]+|@[a-zA-Z0-9_]+|#[a-zA-Z0-9_]+)/g;

export function parseRichText(text: string): ReactNode[] {
  const parts = text.split(TOKEN_REGEX);
  return parts.map((part, i) => {
    if (!part) return createElement("span", { key: i });

    if (/^https?:\/\/[^\s<]+$/.test(part)) {
      const href = part.replace(/[),.;!?]+$/g, "");
      const trailing = part.slice(href.length);
      return createElement(
        "span",
        { key: i },
        createElement(
          "a",
          {
            href,
            target: "_blank",
            rel: "noopener noreferrer",
            className:
              "text-black dark:text-white underline underline-offset-2 transition-colors duration-200 ease-out hover:text-black dark:hover:text-white",
          },
          href,
        ),
        trailing,
      );
    }

    if (/^@[a-zA-Z0-9_]+$/.test(part)) {
      const username = part.slice(1);
      return createElement(
        Link,
        {
          key: i,
          href: `/u/${username}`,
          className:
            "text-black dark:text-white transition-colors duration-200 ease-out hover:underline",
        },
        part,
      );
    }

    if (/^#[a-zA-Z0-9_]+$/.test(part)) {
      return createElement(
        "span",
        { key: i, className: "text-black dark:text-white" },
        part,
      );
    }

    return createElement("span", { key: i }, part);
  });
}

// Back-compat alias
export function renderTextWithLinks(text: string): ReactNode[] {
  return parseRichText(text);
}

const FENCED_CODE_REGEX = /^```[^\r\n]*\r?\n([\s\S]*?)\r?\n?```$/;

/**
 * Code posts are stored without their markdown fence so the feed can render
 * them directly in a <pre>. This also handles legacy posts saved with fences.
 */
export function stripCodeFences(text: string): string {
  const trimmed = text.trim();
  const match = trimmed.match(FENCED_CODE_REGEX);
  return match ? match[1] : trimmed;
}
