"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

// 0 when the top of the article reaches the top of the screen, 1 when its end reaches the bottom.
function measure(article: HTMLElement) {
  const rect = article.getBoundingClientRect();
  const view = window.innerHeight;
  const scrollable = rect.height - view;
  const progress = scrollable <= 0 ? 1 : Math.min(1, Math.max(0, -rect.top / scrollable));
  const inside = rect.top < 0 && rect.bottom > view * 0.5;
  return { progress, inside };
}

export type ReadingProgressProps = {
  /** CSS selector for the element whose scroll progress is shown. */
  selector?: string;
  /** Accessible name for the progress bar. */
  label?: string;
  /** Classes for the fixed band along the bottom of the screen. */
  className?: string;
  /**
   * Classes for the fade behind the pill. Set the `from-*` colour to your page background,
   * e.g. "from-neutral-100 dark:from-neutral-900".
   */
  fadeClassName?: string;
};

/** A pill at the bottom of the screen showing how far the reader is through an article. */
export function ReadingProgress({
  selector = ".article",
  label = "Reading progress",
  className,
  fadeClassName,
}: ReadingProgressProps) {
  const [state, setState] = React.useState({ progress: 0, inside: false });

  React.useEffect(() => {
    const article = document.querySelector<HTMLElement>(selector);
    if (!article) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      setState(measure(article));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [selector]);

  const percent = Math.round(state.progress * 100);

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-0 z-50 flex items-end justify-center",
        "h-[calc(112px+env(safe-area-inset-bottom))] pb-[calc(16px+env(safe-area-inset-bottom))]",
        "transition-opacity duration-200 ease-[ease] motion-reduce:transition-none",
        state.inside ? "opacity-100" : "opacity-0",
        className,
      )}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      aria-hidden={!state.inside}
    >
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 backdrop-blur-[6px] mask-t-from-30%",
          "bg-linear-to-t from-white from-14% to-transparent dark:from-neutral-950",
          fadeClassName,
        )}
      />
      <span
        className={cn(
          "relative flex h-7 items-center gap-2.5 rounded-full border px-3",
          "border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",
          "transition-transform duration-200 ease-[ease] motion-reduce:transition-none",
          state.inside ? "translate-y-0" : "translate-y-2",
        )}
      >
        <span className="relative h-[3px] w-16 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800">
          <span
            className="absolute inset-0 origin-left bg-neutral-900 dark:bg-neutral-100"
            style={{ transform: `scaleX(${state.progress})` }}
          />
        </span>
        <span className="min-w-[3ch] text-right text-xs leading-none tabular-nums text-neutral-500 dark:text-neutral-400">
          {percent}%
        </span>
      </span>
    </div>
  );
}
