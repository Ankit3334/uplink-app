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
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-none border-2 border-retro-border/50 bg-retro-card text-retro-text/75">
        <Icon size={16} strokeWidth={1.8} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium text-retro-text">{label}</span>
        <span className="mt-0.5 block text-xs text-retro-text/75">{description}</span>
      </span>
      {badge ? (
        <span className="flex-shrink-0 rounded-none border-2 border-retro-border/50 bg-retro-card px-2 py-0.5 text-sm font-medium uppercase tracking-wider text-retro-text/60">
          {badge}
        </span>
      ) : (
        <ChevronRight size={15} className="flex-shrink-0 text-retro-text/60" />
      )}
    </>
  );

  const className =
    "flex w-full items-center gap-3 px-4 py-4 transition-colors";

  if (href) {
    return (
      <Link href={href} className={`${className} hover:bg-retro-card`}>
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
        <div className="divide-y divide-retro-border/50 overflow-hidden rounded-none border-2 border-retro-border/50 bg-retro-bg">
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
        <div className="divide-y divide-retro-border/50 overflow-hidden rounded-none border-2 border-retro-border/50 bg-retro-bg">
          <form action={signOut}>
            <SettingsSignOutButton />
          </form>
        </div>
      </div>

      <p className="px-1 text-center text-xs text-retro-text/60">
        UPLINK // built for people who build
      </p>
    </section>
  );
}
