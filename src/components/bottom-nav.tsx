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

  function isActive(href: string) {
    return href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
  }

  function renderItem(
    item: (typeof navItems)[number],
    mobile: boolean,
  ) {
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
            "relative flex items-center border-2 border-transparent transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black dark:focus-visible:ring-white",
            mobile ? "h-12 justify-center gap-1 px-2" : "h-14 gap-3 px-4",
            active
              ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
              : "text-black/75 hover:border-black hover:bg-black hover:text-white dark:text-white/75 dark:hover:border-white dark:hover:bg-white dark:hover:text-black",
          )}
        >
          <Icon size={mobile ? 20 : 22} strokeWidth={2} />
          <span
            className={cn(
              "font-mono uppercase leading-none tracking-[0.1em]",
              mobile ? "text-xl" : "text-xl tracking-[0.12em]",
            )}
          >
            {item.label}
          </span>
          {showBadge ? (
            <span className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center border-2 border-white bg-white px-0.5 font-mono text-lg font-bold leading-none text-black dark:border-black dark:bg-black dark:text-white">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          ) : null}
        </Link>
      </li>
    );
  }

  return (
    <>
      {/* Desktop dashboard sidebar */}
      <aside className="fixed left-0 top-0 z-50 hidden h-screen w-64 flex-col justify-between border-r-2 border-black bg-white p-6 text-black dark:border-white dark:bg-black dark:text-white md:flex">
        <div className="flex flex-col gap-8">
          <div className="border-b-2 border-black pb-4 dark:border-white">
            <p className="font-retro text-xl uppercase text-black dark:text-white">
              UPLINK
            </p>
            <p className="mt-2 font-mono text-xl uppercase tracking-[0.15em] text-black/70 dark:text-white/70">
              {"// Control Deck"}
            </p>
          </div>
          <nav aria-label="Primary sidebar">
            <ul className="flex flex-col gap-2">
              {navItems.map((item) => renderItem(item, false))}
            </ul>
          </nav>
        </div>
        <div className="border-t-2 border-black pt-4 dark:border-white">
          <p className="font-mono text-xl uppercase tracking-[0.12em] text-black/70 dark:text-white/70">
            Status // Online
          </p>
        </div>
      </aside>

      {/* Mobile bottom nav */}
      <nav
        aria-label="Primary mobile"
        className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-black bg-white p-2 text-black dark:border-white dark:bg-black dark:text-white md:hidden"
      >
        <ul className="mx-auto flex max-w-md items-stretch justify-around gap-1">
          {navItems.map((item) => renderItem(item, true))}
        </ul>
      </nav>
    </>
  );
}
