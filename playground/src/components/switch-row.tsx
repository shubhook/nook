"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export type SwitchRowProps = Omit<React.ComponentProps<"button">, "onChange" | "children"> & {
  label: React.ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

/** A full-width settings row: label on the left, an on/off switch on the right. The whole row is the click target. */
export function SwitchRow({ label, checked, onChange, className, ...props }: SwitchRowProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "flex h-9 w-full items-center justify-between rounded-xl text-left text-[13px] text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-800 dark:focus-visible:outline-zinc-200",
        className,
      )}
      {...props}
    >
      {label}
      <span
        aria-hidden
        className={cn(
          "flex h-6 w-10 shrink-0 items-center rounded-xl p-1 transition-colors duration-150 ease-out",
          checked
            ? "bg-zinc-800 shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_1px_2px_rgb(0_0_0/0.24)] dark:bg-zinc-200 dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_1px_2px_rgb(0_0_0/0.5)]"
            : "bg-zinc-200 dark:bg-zinc-700",
        )}
      >
        <span
          className={cn(
            "size-4 rounded-[6px] bg-white shadow-[0_1px_2px_rgb(0_0_0/0.2)] transition-transform duration-200 ease-[cubic-bezier(0.77,0,0.175,1)] motion-reduce:transition-none dark:bg-zinc-900",
            checked && "translate-x-4",
          )}
        />
      </span>
    </button>
  );
}
