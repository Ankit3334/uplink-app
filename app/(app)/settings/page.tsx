import Link from "next/link";
import {
  Bell,
  Bookmark,
  ChevronRight,
  CircleHelp,
  Settings2,
  ShieldCheck,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { signOut } from "@/app/actions/auth";
import { requireUser } from "@/src/lib/auth";
import { SettingsSignOutButton } from "./_components/settings-sign-out-button";

function SettingsRow({
  icon: Icon,
  label,
  description,
  href,
  badge,
}: {
  icon: LucideIcon;
  label: string;
  description: string;
  href?: string;
  badge?: string;
}) {
  const inner = (
    <>
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] text-ink/75">
        <Icon size={16} strokeWidth={1.8} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xl font-medium text-ink">{label}</span>
        <span className="mt-0.5 block text-xl text-ink/75">{description}</span>
      </span>
      {badge ? (
        <span className="flex-shrink-0 rounded-xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8] px-2 py-0.5 text-xl font-medium uppercase tracking-wider text-ink/60">
          {badge}
        </span>
      ) : (
        <ChevronRight size={15} className="flex-shrink-0 text-ink/60" />
      )}
    </>
  );

  const className =
    "flex w-full items-center gap-3 px-4 py-4 transition-colors";

  if (href) {
    return (
      <Link href={href} className={`${className} hover:bg-parchment`}>
        {inner}
      </Link>
    );
  }

  return (
    <div className={`${className} opacity-70`} aria-disabled="true">
      {inner}
    </div>
  );
}

export default async function SettingsPage() {
  await requireUser();

  return (
    <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-4 px-4 pt-6 pb-8 animate-fade-in-up">
      <header className="u-panel p-5">
        <p className="eyebrow flex items-center gap-2">
          <Settings2 size={13} strokeWidth={1.8} />
          Preferences
        </p>
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">
          Manage your profile, privacy and saved activity.
        </p>
      </header>

      <div>
        <p className="eyebrow mb-2 px-1">Account</p>
        <div className="divide-y divide-wood/50 overflow-hidden rounded-3xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8]">
          <SettingsRow
            icon={UserRound}
            label="Edit Profile"
            description="Name, bio, location and professional details"
            href="/profile"
          />
          <SettingsRow
            icon={ShieldCheck}
            label="Account & Privacy"
            description="Security and visibility controls"
            badge="Soon"
          />
          <SettingsRow
            icon={Bell}
            label="Notifications"
            description="Connection requests and network activity"
            href="/notifications"
          />
          <SettingsRow
            icon={Bookmark}
            label="Saved Posts"
            description="Bookmarked transmissions"
            href="/saved"
          />
          <SettingsRow
            icon={CircleHelp}
            label="Help & Support"
            description="Documentation and contact channels"
            badge="Soon"
          />
        </div>
      </div>

      <div>
        <p className="eyebrow mb-2 px-1">Session</p>
        <div className="divide-y divide-wood/50 overflow-hidden rounded-3xl border border-white/20 bg-white/10 text-[#1a1a1a] shadow-2xl backdrop-blur-xl dark:bg-black/30 dark:text-[#f4ecd8]">
          <form action={signOut}>
            <SettingsSignOutButton />
          </form>
        </div>
      </div>

      <p className="px-1 text-center text-xl text-ink/60">
        UPLINK // built for people who build
      </p>
    </section>
  );
}
