"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export type SwatchOption<T extends string> = {
  value: T;
  name: string;
  /** CSS background of the swatch, such as a gradient. Defaults to `value`. "transparent" shows a checkerboard. */
  css?: string;
  /** Replaces the colour square in the list layout, such as an aspect-ratio outline. */
  swatch?: React.ReactNode;
  /** Muted text at the end of the row in the list layout. */
  hint?: React.ReactNode;
};

export type SwatchListProps<T extends string> = Omit<React.ComponentProps<"div">, "onChange" | "children"> & {
  /** Accessible name for the group. */
  label: string;
  value: T | null;
  options: readonly SwatchOption<T>[];
  onChange: (value: T) => void;
  /** "list" shows a row per option. "grid" shows only the swatches, eight to a line. */
  layout?: "list" | "grid";
};

const checker =
  "bg-[conic-gradient(#d4d4d4_25%,#fff_0_50%,#d4d4d4_0_75%,#fff_0)] bg-size-[16px_16px] dark:bg-[conic-gradient(#121212_25%,#2e2e2e_0_50%,#121212_0_75%,#2e2e2e_0)]";

/** One choice from presets, as rows with a swatch and a name or as a grid of bare swatches. */
export function SwatchList<T extends string>({ label, value, options, onChange, layout = "list", className, ...props }: SwatchListProps<T>) {
  const group = React.useId();
  const grid = layout === "grid";
  return (
    <div role="radiogroup" aria-label={label} className={cn(grid ? "grid grid-cols-8 gap-1.5" : "flex flex-col", className)} {...props}>
      {options.map((option) => {
        const background = option.css ?? option.value;
        const clear = background === "transparent";
        return (
          <label
            key={option.value}
            title={grid ? option.name : undefined}
            className={cn(
              "relative cursor-pointer has-focus-visible:outline-2 has-focus-visible:outline-neutral-900 dark:has-focus-visible:outline-neutral-100",
              grid
                ? [
                    "aspect-square rounded-md inset-ring inset-ring-black/15 outline-offset-2 hover:inset-ring-black/50 dark:inset-ring-white/15 dark:hover:inset-ring-white/50",
                    "has-checked:outline-2 has-checked:outline-neutral-900 has-focus-visible:outline-4 dark:has-checked:outline-neutral-100",
                    clear && checker,
                  ]
                : [
                    "flex h-7 shrink-0 items-center gap-2.5 rounded-md px-2 text-[13px] text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-100",
                    "has-checked:bg-neutral-200 has-checked:text-neutral-900 dark:has-checked:bg-neutral-800 dark:has-checked:text-neutral-100",
                  ],
            )}
            style={grid && !clear ? { background } : undefined}
          >
            {/* A real radio, so arrow keys and form semantics come from the browser. */}
            <input
              type="radio"
              name={group}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
              aria-label={option.name}
              className="absolute inset-0 size-full cursor-pointer appearance-none opacity-0"
            />
            {!grid && (
              <>
                {option.swatch ?? (
                  <span
                    aria-hidden="true"
                    className={cn("size-4 shrink-0 rounded-[4px] inset-ring inset-ring-black/15 dark:inset-ring-white/15", clear && [checker, "bg-size-[8px_8px]"])}
                    style={clear ? undefined : { background }}
                  />
                )}
                <span className="min-w-0 flex-1 truncate">{option.name}</span>
                {option.hint && <span className="shrink-0 font-mono text-xs text-neutral-600 tabular-nums dark:text-neutral-400">{option.hint}</span>}
              </>
            )}
          </label>
        );
      })}
    </div>
  );
}
