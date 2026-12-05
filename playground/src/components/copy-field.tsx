"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export type CopyFieldProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** The text to copy, such as an invite link. Null while it is still being created. */
  value: string | null;
  /** Shown in place of the value while it is null. */
  pending?: React.ReactNode;
  /** What to display for the value. Defaults to the value without its http(s) scheme. */
  display?: (value: string) => React.ReactNode;
  /** Called after a successful copy, for example to show a toast. */
  onCopy?: (value: string) => void;
};

/** A one-line field showing a link or code with a Copy button. Shows the value without the scheme and copies it in full. */
export function CopyField({ value, pending = "Creating link…", display = (v) => v.replace(/^https?:\/\//, ""), onCopy, className, ...props }: CopyFieldProps) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  React.useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return; // Clipboard blocked: the value is still on screen to copy by hand.
    }
    setCopied(true);
    onCopy?.(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1400);
  }

  return (
    <div
      className={cn(
        "flex h-12 items-center gap-2 rounded-xl border border-neutral-200 bg-neutral-100 pr-1.5 pl-3.5 font-mono text-[13px] text-neutral-800",
        "dark:border-neutral-800 dark:bg-neutral-950 dark:text-white",
        className,
      )}
      {...props}
    >
      <span className={cn("min-w-0 flex-1 truncate", !value && "text-neutral-500 dark:text-zinc-500")}>{value ? display(value) : pending}</span>
      <button
        type="button"
        disabled={!value}
        onClick={copy}
        className={cn(
          "h-[34px] shrink-0 rounded-[9px] bg-neutral-800 px-3 font-sans text-[13px] font-medium text-white disabled:opacity-50",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-stone-100 dark:text-neutral-900",
        )}
      >
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}
