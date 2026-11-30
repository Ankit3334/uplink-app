"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, House, Plus, Search, User } from "lucide-react";
import { glassSurfaceStyle, useGlassOpacity } from "@/src/components/glass-opacity";
import { cn, triggerHaptic } from "@/src/lib/utils";

const navItems = [
  { href: "/", label: "Home", icon: House },
  { href: "/explore", label: "Explore", icon: Search },
  { href: "/upload", label: "Create", icon: Plus },
  { href: "/notifications", label: "Activity", icon: Bell },
  { href: "/profile", label: "Profile", icon: User },
] as const;

export function BottomNav({ unreadCount = 0 }: { unreadCount?: number }) {
  const pathname = usePathname();
  const { opacity } = useGlassOpacity();

  function isActive(href: string) {
    return href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
  }

  function renderItem(item: (typeof navItems)[number], mobile: boolean) {
    const Icon = item.icon;
    const active = isActive(item.href);
    const showBadge = item.href === "/notifications" && unreadCount > 0;

    return (
      <li key={item.href} className={mobile ? "flex-1" : "w-full"}>
        <Link
          href={item.href}
          onClick={triggerHaptic}
          aria-current={active ? "page" : undefined}
          className={cn(
            "relative flex items-center rounded-xl font-retro uppercase leading-none transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
            mobile ? "h-12 justify-center gap-1 px-1 text-sm" : "h-14 gap-3 px-4 text-lg",
            active
              ? "rounded-r-xl border-l-4 border-[#c5a059] bg-[#c5a059]/10 text-[#c5a059]"
              : "border border-transparent text-ink/80 hover:border-[#c5a059]/40 hover:bg-[#c5a059]/5 hover:text-[#c5a059] dark:text-parchment/80",
          )}
        >
          <Icon size={mobile ? 18 : 20} strokeWidth={2} />
          <span className="truncate tracking-[0.08em]">{item.label}</span>
          {showBadge ? (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border border-white/20 bg-gold px-0.5 font-sans text-sm font-bold leading-none text-[#2c1e12]">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          ) : null}
        </Link>
      </li>
    );
  }

  return (
    <>
      {/* Desktop floating glass sidebar */}
      <aside
        style={glassSurfaceStyle(opacity)}
        className="glass-surface fixed left-4 top-4 z-50 hidden h-[calc(100vh-2rem)] w-64 flex-col justify-between rounded-3xl border border-white/10 p-6 text-[#1a1a1a] shadow-2xl backdrop-blur-2xl dark:text-[#f4ecd8] md:flex"
      >
        <div className="flex flex-col gap-8">
          <div className="border-b border-white/20 pb-4">
            <p className="font-retro text-xl uppercase tracking-[0.12em] text-gold">
              UPLINK
            </p>
            <p className="mt-2 font-sans text-lg italic text-ink/70 dark:text-parchment/75">
              {"// The Chronicle"}
            </p>
          </div>
          <nav aria-label="Primary sidebar">
            <ul className="flex flex-col gap-2">
              {navItems.map((item) => renderItem(item, false))}
            </ul>
          </nav>
        </div>
        <div className="border-t border-white/20 pt-4">
          <p className="font-sans text-lg italic text-ink/70 dark:text-parchment/70">
            Status // Court in session
          </p>
        </div>
      </aside>

      {/* Mobile floating glass bottom bar */}
      <nav
        aria-label="Primary mobile"
        style={glassSurfaceStyle(opacity)}
        className="glass-surface fixed inset-x-2 bottom-2 z-50 rounded-3xl border border-white/10 p-2 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:text-[#f4ecd8] md:hidden"
      >
        <ul className="mx-auto flex max-w-md items-stretch justify-around gap-1">
          {navItems.map((item) => renderItem(item, true))}
        </ul>
      </nav>
    </>
  );
}
