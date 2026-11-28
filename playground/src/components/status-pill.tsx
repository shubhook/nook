import * as React from "react";

import { cn } from "@/lib/utils";

const tones = {
  success: {
    pill: "bg-green-500/10",
    dot: "bg-green-500",
  },
  warning: {
    pill: "bg-yellow-700/12 dark:bg-orange-300/12",
    dot: "bg-yellow-700 dark:bg-orange-300",
  },
  neutral: {
    pill: "bg-zinc-500/10 text-zinc-600 dark:text-zinc-400",
    dot: "bg-zinc-400",
  },
} as const;

export type StatusPillTone = keyof typeof tones;

export type StatusPillProps = React.ComponentProps<"span"> & {
  /** Colour of the dot and tint. Defaults to "success". */
  tone?: StatusPillTone;
};

/** A small tinted chip with a coloured dot. The label is whatever you pass as children. */
export function StatusPill({ tone = "success", className, children, ...props }: StatusPillProps) {
  return (
    <span
      data-tone={tone}
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        tones[tone].pill,
        className,
      )}
      {...props}
    >
      <span aria-hidden className={cn("size-1.5 rounded-full", tones[tone].dot)} />
      {children}
    </span>
  );
}
