"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from "react";

const STORAGE_KEY = "uplink-glass-opacity";
const DEFAULT_OPACITY = 0.1;

export const MIN_GLASS_OPACITY = 0.05;
export const MAX_GLASS_OPACITY = 0.6;

type GlassOpacityValue = {
  opacity: number;
  setOpacity: (value: number) => void;
};

const listeners = new Set<() => void>();

function clampOpacity(value: number) {
  return Math.min(MAX_GLASS_OPACITY, Math.max(MIN_GLASS_OPACITY, value));
}

function readStoredOpacity() {
  if (typeof window === "undefined") return DEFAULT_OPACITY;

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === null) return DEFAULT_OPACITY;
    const parsed = Number(stored);
    return Number.isFinite(parsed) ? clampOpacity(parsed) : DEFAULT_OPACITY;
  } catch {
    return DEFAULT_OPACITY;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getServerSnapshot() {
  return DEFAULT_OPACITY;
}

const GlassOpacityContext = createContext<GlassOpacityValue>({
  opacity: DEFAULT_OPACITY,
  setOpacity: () => {},
});

export function GlassOpacityProvider({ children }: { children: ReactNode }) {
  const opacity = useSyncExternalStore(
    subscribe,
    readStoredOpacity,
    getServerSnapshot,
  );

  function setOpacity(value: number) {
    const next = clampOpacity(value);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(next));
    } catch {
      // Storage can be unavailable; the in-memory value still updates.
    }
    listeners.forEach((listener) => listener());
  }

  return (
    <GlassOpacityContext.Provider value={{ opacity, setOpacity }}>
      {children}
    </GlassOpacityContext.Provider>
  );
}

export function useGlassOpacity() {
  return useContext(GlassOpacityContext);
}

/** Inline CSS variables let the stylesheet pick the light or dark alpha. */
export function glassSurfaceStyle(opacity: number): CSSProperties {
  return {
    "--glass-bg-light": `rgba(244, 236, 216, ${opacity})`,
    "--glass-bg-dark": `rgba(0, 0, 0, ${opacity})`,
  } as CSSProperties;
}
