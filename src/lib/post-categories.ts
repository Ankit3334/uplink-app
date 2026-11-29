/** Shared post category labels and the ultra-subtle feed badge treatment. */
export const POST_CATEGORY_LABELS: Record<string, string> = {
  general: "General",
  question: "Question",
  hiring: "Hiring",
  showdev: "ShowDev",
};

export const POST_CATEGORY_BADGE_CLASS =
  "inline-flex rounded-xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-2 py-0.5 text-xl uppercase tracking-wider text-ink/75";

export function categoryLabel(category: string | null | undefined) {
  if (!category) return null;
  return POST_CATEGORY_LABELS[category] ?? "General";
}

/** Smart feed tabs. `all` is the only value that skips the category filter. */
export const FEED_TABS = [
  { value: "all", label: "All" },
  { value: "hiring", label: "Hiring" },
  { value: "showdev", label: "ShowDev" },
  { value: "question", label: "Questions" },
] as const;

export type FeedTabValue = (typeof FEED_TABS)[number]["value"];

export function feedTabForCategory(
  category: string | null | undefined,
): FeedTabValue {
  if (
    category === "hiring" ||
    category === "showdev" ||
    category === "question"
  ) {
    return category;
  }
  return "all";
}
