"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export type SegmentedOption<T extends string> = { value: T; label: React.ReactNode };

export type SegmentedControlProps<T extends string> = Omit<React.ComponentProps<"div">, "onChange" | "children"> & {
  /** Accessible name for the group. */
  label: string;
  value: T;
  options: readonly SegmentedOption<T>[];
  onChange: (value: T) => void;
};

/**
 * Equal-width options in a sunken 36px track. A dark pill slides under the selected option.
 * Behaves as a radio group: Tab reaches the selected option, arrow keys move the selection.
 */
export function SegmentedControl<T extends string>({ label, value, options, onChange, className, ...props }: SegmentedControlProps<T>) {
  const buttons = React.useRef<(HTMLButtonElement | null)[]>([]);
  const index = Math.max(0, options.findIndex((o) => o.value === value));

  function onKeyDown(event: React.KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    const target = event.key === "Home" ? 0 : event.key === "End" ? options.length - 1 : step ? (index + step + options.length) % options.length : -1;
    if (target < 0) return;
    event.preventDefault();
    onChange(options[target].value);
    buttons.current[target]?.focus();
  }

  return (
    <div
      role="radiogroup"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={cn("relative flex h-9 rounded-xl border border-zinc-200 bg-zinc-100 p-1 dark:border-zinc-800 dark:bg-zinc-800", className)}
      {...props}
    >
      {options.length > 0 && (
        <span
          aria-hidden
          className={cn(
            "absolute inset-y-1 left-1 rounded-[10px] bg-zinc-800 transition-transform duration-200 ease-[cubic-bezier(0.77,0,0.175,1)] motion-reduce:transition-none",
            "shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_1px_2px_rgb(0_0_0/0.24)] dark:bg-zinc-200 dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_1px_2px_rgb(0_0_0/0.5)]",
          )}
          style={{ width: `calc((100% - 0.5rem) / ${options.length})`, transform: `translateX(${index * 100}%)` }}
        />
      )}
      {options.map((option, i) => {
        const selected = i === index;
        return (
          <button
            key={option.value}
            ref={(node) => { buttons.current[i] = node; }}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(option.value)}
            className={cn(
              "relative flex-1 rounded-[10px] px-2 text-[13px] font-medium transition-[color,transform] duration-200 ease-in-out motion-safe:active:scale-97",
              "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-zinc-500",
              selected ? "text-white dark:text-zinc-950" : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
