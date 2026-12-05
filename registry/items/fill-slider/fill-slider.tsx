"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export type FillSliderProps = Omit<React.ComponentProps<"input">, "type" | "value" | "onChange" | "min" | "max" | "step"> & {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  /** Appended to the shown value, such as "px" or "%". */
  unit?: string;
  onChange: (value: number) => void;
  /** Formats the shown value. Defaults to as many decimals as `step` has. */
  format?: (value: number) => string;
};

const decimals = (step: number) => (String(step).split(".")[1] ?? "").length;

/**
 * A 36px track that fills left to right with the value. The label sits inside the track on the left
 * and the value on the right. A transparent native range input covers the track, so dragging,
 * clicking and arrow keys all work as usual.
 */
export function FillSlider({ label, value, min, max, step = 1, unit = "", onChange, format, id, className, ...props }: FillSliderProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const pct = max === min ? 0 : ((Math.min(max, Math.max(min, value)) - min) / (max - min)) * 100;
  return (
    <div className={cn(
      "group relative h-9 overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800",
      "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-zinc-800 dark:has-[:focus-visible]:outline-zinc-200",
      className,
    )}>
      {/* A full-width layer slid left by the unfilled share, so value changes animate on transform only. */}
      <div
        className="absolute inset-0 bg-zinc-200 transition-transform duration-200 ease-[cubic-bezier(0.25,0.1,0.25,1)] motion-reduce:transition-none dark:bg-zinc-700"
        style={{ transform: `translateX(${pct - 100}%)` }}
      >
        <div className="absolute inset-y-2 right-0 w-1 rounded-full bg-zinc-800/40 opacity-0 transition-opacity duration-100 ease-out group-hover:opacity-100 dark:bg-zinc-200/40" />
      </div>
      <label htmlFor={inputId} className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-[13px] text-zinc-500 dark:text-zinc-400">
        {label}
      </label>
      <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center font-mono text-[13px] text-zinc-900 tabular-nums dark:text-zinc-100">
        {format ? format(value) : value.toFixed(decimals(step))}
        {unit}
      </span>
      <input
        id={inputId}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="absolute inset-0 size-full cursor-ew-resize opacity-0"
        {...props}
      />
    </div>
  );
}
