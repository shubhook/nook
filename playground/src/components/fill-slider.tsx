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
 * A 32px track that fills left to right with the value. The label sits inside the track on the left
 * and the value on the right. A transparent native range input covers the track, so dragging,
 * clicking and arrow keys all work as usual.
 */
export function FillSlider({ label, value, min, max, step = 1, unit = "", onChange, format, id, className, ...props }: FillSliderProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const pct = max === min ? 0 : ((Math.min(max, Math.max(min, value)) - min) / (max - min)) * 100;
  return (
    <div className={cn(
      "relative h-8 overflow-hidden rounded-lg bg-neutral-100 inset-ring inset-ring-neutral-200 dark:bg-neutral-900 dark:inset-ring-neutral-800",
      "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-neutral-900 dark:has-[:focus-visible]:outline-neutral-100",
      className,
    )}>
      {/* A full-width layer slid left by the unfilled share, so value changes animate on transform only. */}
      <div
        className="absolute inset-0 bg-neutral-200 transition-transform duration-200 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none dark:bg-neutral-800"
        style={{ transform: `translateX(${pct - 100}%)` }}
      >
        {/* The bright line runs along the bottom edge, clear of the label. */}
        <div className="absolute inset-x-0 bottom-0 h-0.5 bg-neutral-500 dark:bg-neutral-400" />
      </div>
      <label htmlFor={inputId} className="pointer-events-none absolute inset-y-0 left-2.5 flex items-center text-[13px] text-neutral-600 dark:text-neutral-400">
        {label}
      </label>
      <span className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center font-mono text-xs text-neutral-900 tabular-nums dark:text-neutral-100">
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
