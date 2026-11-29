"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, House, Plus, Search, User } from "lucide-react";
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

  return (
    <nav
      aria-label="Primary"
      className="sticky top-0 z-50 border-b-2 border-retro-border bg-retro-card"
    >
      <ul className="mx-auto flex max-w-6xl items-stretch justify-center gap-2 px-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          const isCreate = item.href === "/upload";
          const showBadge = item.href === "/notifications" && unreadCount > 0;

          return (
            <li key={item.href} className="h-full">
              <Link
                href={item.href}
                onClick={triggerHaptic}
                aria-current={isActive ? "page" : undefined}
                className="flex h-full items-center justify-center"
              >
                <span
                  className={cn(
                    "relative flex h-12 flex-1 flex-row items-center justify-center gap-2 border-2 border-transparent px-4 transition-colors duration-200 ease-out",
                    isActive
                      ? isCreate
                        ? "border-retro-border bg-retro-primary text-retro-bg"
                        : "border-retro-border bg-retro-card text-retro-text"
                      : "text-retro-text/75 hover:border-retro-border hover:text-retro-primary",
                  )}
                >
                  <Icon size={18} strokeWidth={1.8} />
                  {showBadge ? (
                    <span className="absolute -right-1 -top-0.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full border-2 border-retro-bg bg-retro-primary px-0.5 font-mono text-sm font-bold leading-none text-retro-bg">
                      {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                  ) : null}
                  <span className="text-xs uppercase leading-none tracking-[0.1em] sm:text-sm sm:tracking-[0.12em]">
                    {item.label}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
