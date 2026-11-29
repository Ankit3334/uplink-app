"use client";

import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";

type BottomSheetProps = {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  className?: string;
  maxHeightClassName?: string;
};

export function BottomSheet({
  open,
  onClose,
  title = "Options",
  children,
}: BottomSheetProps) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  // Portaling to body guarantees no ancestor with backdrop-filter, transform
  // or overflow can create a stacking context that blurs/clips the sheet.
  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* 1. THE BLURRY BACKDROP (Sibling 1) */}
      <div
        className="fixed inset-0 z-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* 2. THE SHARP CONTENT (Sibling 2 - NEVER INSIDE THE BACKDROP) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative z-50 max-h-[85vh] w-full max-w-2xl overflow-y-auto border-2 border-retro-border bg-retro-card text-retro-text shadow-2xl"
      >
        {/* Drag Handle */}
        <div className="sticky top-0 z-10 flex justify-center border-b border-retro-border/30 bg-retro-bg pt-3 pb-2">
          <div className="h-1.5 w-12 rounded-full bg-retro-card" />
        </div>

        <div className="bg-retro-card p-6">{children}</div>
      </div>
    </div>,
    document.body,
  );
}
