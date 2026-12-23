"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export type BounceScrollProps = React.ComponentProps<"div"> & {
  /** Classes for the element that moves, such as padding or a flex column. */
  contentClassName?: string;
};

/** Furthest the content stretches past the end, in px. */
const MAX_PULL = 56;
/** Share of each wheel pixel that turns into stretch. */
const RESISTANCE = 0.55;
/** How fast the pull fades once input stops, in seconds (time constant). */
const PULL_DECAY = 0.15;
/** Largest wheel delta one event counts, so a mouse-wheel notch doesn't fling the content. */
const MAX_DELTA = 60;
/** How quickly the content follows the pull, in 1/s: the frequency of a critically damped spring. */
const FOLLOW_RATE = 20;

/**
 * A vertical scroll container that stretches when a wheel or trackpad scrolls past its top or
 * bottom, then eases back without oscillating. Touch devices keep their own native bounce.
 */
export function BounceScroll({ className, contentClassName, children, ...props }: BounceScrollProps) {
  const scroller = React.useRef<HTMLDivElement>(null);
  const content = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = scroller.current;
    const inner = content.current;
    if (!el || !inner) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let pull = 0;
    let offset = 0;
    let velocity = 0;
    let frame = 0;
    let last = 0;

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      pull *= Math.exp(-dt / PULL_DECAY);
      // A rubber band: approaches MAX_PULL but never reaches it.
      const target = Math.sign(pull) * MAX_PULL * (1 - 1 / ((Math.abs(pull) / MAX_PULL) * RESISTANCE + 1));
      // The exact step of a critically damped spring, so a slow frame can't overshoot into a wobble.
      const from = offset - target;
      const k = velocity + FOLLOW_RATE * from;
      const decay = Math.exp(-FOLLOW_RATE * dt);
      offset = target + (from + k * dt) * decay;
      velocity = (velocity - FOLLOW_RATE * k * dt) * decay;
      if (Math.abs(pull) < 0.05 && Math.abs(offset) < 0.05 && Math.abs(velocity) < 0.5) {
        pull = offset = velocity = frame = 0;
        inner.style.transform = "";
        return;
      }
      inner.style.transform = `translateY(${offset}px)`;
      frame = requestAnimationFrame(step);
    };

    const onWheel = (e: WheelEvent) => {
      if (reduced.matches || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const atTop = el.scrollTop <= 0 && e.deltaY < 0;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1 && e.deltaY > 0;
      if (!atTop && !atBottom) return;
      // Firefox can report wheel deltas in lines instead of pixels.
      const px = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      pull -= Math.max(-MAX_DELTA, Math.min(MAX_DELTA, px));
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(step);
      }
    };

    el.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      el.removeEventListener("wheel", onWheel);
      cancelAnimationFrame(frame);
      inner.style.transform = "";
    };
  }, []);

  return (
    // The browser's own overscroll is off, so the two never fight.
    <div ref={scroller} className={cn("overflow-y-auto overscroll-none", className)} {...props}>
      <div ref={content} className={contentClassName}>
        {children}
      </div>
    </div>
  );
}
