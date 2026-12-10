"use client";

import React, { createContext, useContext, useState, useSyncExternalStore } from "react";

interface PlaygroundContextValue {
  isJoinOpen: boolean;
  joinContext: string;
  openJoinModal: (contextLabel?: string) => void;
  closeJoinModal: () => void;
  unlockedBadges: string[];
  unlockBadge: (badgeId: string) => void;
}

const PlaygroundContext = createContext<PlaygroundContextValue | null>(null);

const STORAGE_KEY = "interactup_passport_badges_v1";
const DEFAULT_BADGES = ["first-hello"];
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) || JSON.stringify(DEFAULT_BADGES);
  } catch {
    return JSON.stringify(DEFAULT_BADGES);
  }
}

function getServerSnapshot(): string {
  return JSON.stringify(DEFAULT_BADGES);
}

export function PlaygroundProvider({ children }: { children: React.ReactNode }) {
  const [isJoinOpen, setIsJoinOpen] = useState(false);
  const [joinContext, setJoinContext] = useState("Join the InteractUp Community");

  const rawBadges = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  let unlockedBadges = DEFAULT_BADGES;
  try {
    const parsed = JSON.parse(rawBadges);
    if (Array.isArray(parsed) && parsed.length > 0) {
      unlockedBadges = parsed;
    }
  } catch {
    unlockedBadges = DEFAULT_BADGES;
  }

  const unlockBadge = (badgeId: string) => {
    if (unlockedBadges.includes(badgeId)) return;
    const next = [...unlockedBadges, badgeId];
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      listeners.forEach((cb) => cb());
    } catch {
      // Ignore storage errors
    }
  };

  const openJoinModal = (contextLabel?: string) => {
    setJoinContext(contextLabel || "Join the InteractUp Community");
    setIsJoinOpen(true);
  };

  const closeJoinModal = () => setIsJoinOpen(false);

  return (
    <PlaygroundContext.Provider
      value={{
        isJoinOpen,
        joinContext,
        openJoinModal,
        closeJoinModal,
        unlockedBadges,
        unlockBadge,
      }}
    >
      {children}
    </PlaygroundContext.Provider>
  );
}

export function usePlayground() {
  const ctx = useContext(PlaygroundContext);
  if (!ctx) {
    throw new Error("usePlayground must be used within a PlaygroundProvider");
  }
  return ctx;
}
