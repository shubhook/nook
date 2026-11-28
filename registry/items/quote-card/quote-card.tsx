import * as React from "react";

import { cn } from "@/lib/utils";

export type QuoteCardProps = Omit<React.ComponentProps<"figure">, "children"> & {
  /** The quote itself. */
  quote: React.ReactNode;
  /** Who said it, shown under the quote on the right. */
  attribution?: React.ReactNode;
  /** A small decoration in the top-right corner, such as an inline SVG. It inherits a muted text colour. */
  doodle?: React.ReactNode;
  /** The large glyph in the top-left corner. Defaults to a straight double quote. */
  mark?: React.ReactNode;
};

/** A bordered card holding a short centred quote, with a large quote mark and an optional corner doodle. */
export function QuoteCard({ quote, attribution, doodle, mark = '"', className, ...props }: QuoteCardProps) {
  return (
    <figure
      className={cn(
        "relative rounded-2xl border border-neutral-200 bg-white px-5 pt-[22px] pb-[18px]",
        "dark:border-neutral-800 dark:bg-neutral-900",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        className="absolute top-2 left-4 font-[Georgia,serif] text-[56px] leading-none text-neutral-200 dark:text-neutral-800"
      >
        {mark}
      </span>
      {doodle ? (
        <span aria-hidden className="absolute top-3 right-4 text-neutral-400 dark:text-neutral-500">
          {doodle}
        </span>
      ) : null}
      <blockquote className="px-7 pt-2 text-center text-sm leading-[22px] italic text-neutral-600 dark:text-neutral-400">
        <p>{quote}</p>
      </blockquote>
      {attribution ? (
        <figcaption className="mt-2 text-right text-xs leading-6 text-neutral-400 dark:text-neutral-500">
          {attribution}
        </figcaption>
      ) : null}
    </figure>
  );
}
