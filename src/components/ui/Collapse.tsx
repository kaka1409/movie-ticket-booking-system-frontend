"use client";

import { useEffect, useState, type ReactNode } from "react";

/** Matches `duration-300` on the clip element. */
const COLLAPSE_ANIMATION_MS = 300;

/**
 * Animated disclosure for sections that expand and collapse in place: the
 * grid `0fr → 1fr` row trick animates height both ways. The clip stays
 * mounted for one animation cycle after `open` flips false so it can shrink
 * before unmounting, and the closed frame is committed before the open class
 * lands — a page load with `open` already true renders open, unanimated.
 */
export default function Collapse({ open, children }: { open: boolean; children: ReactNode }) {
  const [isMounted, setIsMounted] = useState(open);
  const [isOpenClass, setIsOpenClass] = useState(open);
  const [trackedOpen, setTrackedOpen] = useState(open);

  // Derived-state swap during render (same pattern as `AdminTable`): React
  // re-renders before commit, so the closed frame and the open class never
  // land in the same paint.
  if (trackedOpen !== open) {
    setTrackedOpen(open);
    if (open) {
      setIsMounted(true);
    } else {
      setIsOpenClass(false);
    }
  }

  // The rAF callback flips the class one painted frame after the 0fr commit,
  // giving the entrance transition an origin.
  useEffect(() => {
    if (!isMounted || !open || isOpenClass) return;
    const frame = requestAnimationFrame(() => setIsOpenClass(true));
    return () => cancelAnimationFrame(frame);
  }, [isMounted, open, isOpenClass]);

  useEffect(() => {
    if (open || !isMounted) return;
    const timer = setTimeout(() => setIsMounted(false), COLLAPSE_ANIMATION_MS);
    return () => clearTimeout(timer);
  }, [open, isMounted]);

  if (!isMounted) return null;

  return (
    <div
      className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
        isOpenClass ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
      }`}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}
