"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export type NumberFieldProps = Omit<React.ComponentProps<"input">, "value" | "onChange" | "min" | "max" | "step" | "type"> & {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  /** Arrow-key step. Shift+arrow moves ten steps. */
  step?: number;
  /** Shown inside the field on the right, such as "px" or "dpi". */
  unit?: string;
};

/**
 * A free-form number field for values where a slider's range would be arbitrary.
 * Keeps what you type while it isn't a number yet ("", "1."), commits every valid in-range value,
 * and clamps to min/max when the field loses focus. Arrow keys step the value.
 */
export function NumberField({ value, onChange, min = -Infinity, max = Infinity, step = 1, unit, className, onBlur, onKeyDown, ...props }: NumberFieldProps) {
  const [draft, setDraft] = React.useState<string | null>(null);
  const clamp = (n: number) => Math.min(max, Math.max(min, n));
  return (
    <div className={cn("relative", className)}>
      <input
        type="text"
        inputMode="decimal"
        spellCheck={false}
        autoComplete="off"
        {...props}
        value={draft ?? String(value)}
        onChange={(e) => {
          setDraft(e.target.value);
          const n = Number(e.target.value);
          if (e.target.value.trim() && Number.isFinite(n) && n >= min && n <= max) onChange(n);
        }}
        onBlur={(e) => {
          const n = Number(draft);
          if (draft !== null && draft.trim() && Number.isFinite(n)) onChange(clamp(n));
          setDraft(null);
          onBlur?.(e);
        }}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
          e.preventDefault();
          const delta = step * (e.shiftKey ? 10 : 1) * (e.key === "ArrowUp" ? 1 : -1);
          setDraft(null);
          onChange(clamp(Math.round((value + delta) * 1e6) / 1e6));
        }}
        className={cn(
          "h-9 w-full rounded-xl border border-zinc-200 bg-zinc-100 px-3 font-mono text-[13px] text-zinc-900 tabular-nums outline-none focus:border-zinc-500/50 focus:bg-white",
          "dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-100 dark:focus:border-zinc-400/50 dark:focus:bg-zinc-900",
          unit && "pr-10",
        )}
      />
      {unit && <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-zinc-500 dark:text-zinc-400">{unit}</span>}
    </div>
  );
}
