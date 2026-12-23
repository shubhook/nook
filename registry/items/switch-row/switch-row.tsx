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
        "flex h-8 w-full items-center justify-between rounded-lg text-left text-[13px] text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100",
        className,
      )}
      {...props}
    >
      {label}
      <span
        aria-hidden
        className={cn(
          "flex h-[18px] w-8 shrink-0 items-center rounded-full p-0.5 transition-colors duration-150 ease-out",
          checked ? "bg-neutral-900 dark:bg-neutral-100" : "bg-neutral-300 dark:bg-neutral-700",
        )}
      >
        <span
          className={cn(
            "size-3.5 rounded-full transition-[translate,background-color] duration-280 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none",
            checked ? "translate-x-3.5 bg-white dark:bg-neutral-950" : "bg-white dark:bg-neutral-400",
          )}
        />
      </span>
    </button>
  );
}
