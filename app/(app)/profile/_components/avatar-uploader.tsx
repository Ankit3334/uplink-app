"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { ImagePlus, Loader2 } from "lucide-react";
import { updateAvatar, type UpdateAvatarState } from "@/app/actions/profile";
import { triggerHaptic } from "@/src/lib/utils";

const initialState: UpdateAvatarState = {};

function UploadButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      onClick={triggerHaptic}
      disabled={pending}
      className="flex w-full items-center justify-center gap-2 border-2 border-retro-border bg-retro-card px-4 py-3 text-xs font-bold uppercase tracking-[0.2em] text-retro-primary transition-colors hover:border-retro-border hover:bg-retro-card focus-visible:border-retro-primary focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? (
        <>
          <Loader2 size={14} className="animate-spin" />
          <span className="text-retro-text">Uploading...</span>
        </>
      ) : (
        "UPLOAD"
      )}
    </button>
  );
}

function AvatarForm({
  state,
  formAction,
  currentAvatarUrl,
}: {
  state: UpdateAvatarState;
  formAction: (payload: FormData) => void;
  currentAvatarUrl: string | null;
}) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const shown = previewUrl ?? currentAvatarUrl;

  return (
    <form action={formAction} className="flex-1 space-y-3">
      <input
        id="avatar"
        name="avatar"
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const url = URL.createObjectURL(file);
          setPreviewUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return url;
          });
        }}
      />

      <div className="flex flex-wrap gap-2">
        <label
          htmlFor="avatar"
          className="inline-flex cursor-pointer items-center justify-center border-2 border-retro-border bg-retro-card px-3 py-2 font-mono text-sm uppercase tracking-[0.18em] text-retro-text/90 transition-colors hover:border-retro-border hover:text-retro-text"
        >
          {shown ? "CHANGE NODE ICON" : "UPLOAD AVATAR"}
        </label>
      </div>

      {previewUrl ? <UploadButton /> : null}

      {state?.error ? (
        <div
          role="alert"
          className="border-2 border-retro-border bg-retro-card px-3 py-2 font-mono text-sm uppercase tracking-[0.08em] text-retro-text/90"
        >
          {state.error}
        </div>
      ) : null}

      {state?.success ? (
        <div role="status" className="border-2 border-retro-border bg-retro-card px-3 py-2 font-mono text-sm uppercase tracking-[0.08em] text-retro-text/90">
          Avatar updated.
        </div>
      ) : null}
    </form>
  );
}

export function AvatarUploader({
  initialAvatarUrl,
}: {
  initialAvatarUrl: string | null;
}) {
  const [state, formAction] = useActionState(updateAvatar, initialState);
  const currentAvatarUrl = state?.avatarUrl ?? initialAvatarUrl;

  return (
    <div className="rounded-none border-2 border-retro-border/50 bg-retro-bg p-5">
      <p className="font-mono text-sm uppercase tracking-[0.2em] text-retro-text/60">
        Node Icon
      </p>
      <div className="mt-4 flex items-start gap-4">
        <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center overflow-hidden border-2 border-retro-border/50 bg-retro-card text-retro-text/60">
          {currentAvatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={currentAvatarUrl}
              alt="Node icon"
              className="h-full w-full object-cover"
            />
          ) : (
            <ImagePlus size={28} strokeWidth={1.5} />
          )}
        </div>

        <AvatarForm
          key={state?.success ?? "init"}
          state={state}
          formAction={formAction}
          currentAvatarUrl={currentAvatarUrl}
        />
      </div>
    </div>
  );
}
