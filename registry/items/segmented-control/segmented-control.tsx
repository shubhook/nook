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
 * Equal-width options in a sunken 32px track. A flat pill slides under the selected option.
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
      className={cn("relative flex h-8 rounded-lg border border-neutral-200 bg-neutral-100 p-px dark:border-neutral-800 dark:bg-neutral-900", className)}
      {...props}
    >
      {options.length > 0 && (
        <span
          aria-hidden
          className="absolute inset-y-px left-px rounded-md bg-white shadow-sm transition-transform duration-280 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none dark:bg-neutral-700 dark:shadow-none"
          style={{ width: `calc((100% - 2px) / ${options.length})`, transform: `translateX(${index * 100}%)` }}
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
              "relative min-w-0 flex-1 truncate rounded-md px-2 text-[13px] transition-[color,transform] duration-200 ease-in-out motion-safe:active:scale-97",
              "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100",
              selected ? "text-neutral-900 dark:text-neutral-100" : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
