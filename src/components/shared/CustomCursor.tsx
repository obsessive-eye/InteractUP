"use client";

import { useEffect, useState } from "react";

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = target.closest("a, button, [role='button'], input, select, textarea");
        setIsPointer(Boolean(interactive));
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9999] transition-transform duration-150 ease-out"
      style={{
        transform: `translate3d(${pos.x - (isPointer ? 16 : 8)}px, ${pos.y - (isPointer ? 16 : 8)}px, 0)`,
      }}
    >
      <div
        className={`rounded-full border-2 border-[var(--outline-color)] transition-all duration-150 ${
          isPointer
            ? "h-8 w-8 bg-[#C9EF72]/60 scale-110"
            : "h-4 w-4 bg-[#7554E8] dark:bg-[#7554E8]/80"
        }`}
      />
    </div>
  );
}
