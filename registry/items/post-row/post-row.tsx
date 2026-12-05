import * as React from "react";

import { cn } from "@/lib/utils";

export type PostRowProps = Omit<React.ComponentProps<"a">, "title"> & {
  href: string;
  title: React.ReactNode;
  /** One-line summary under the title. */
  description?: React.ReactNode;
  /** Preformatted date, such as "Nov 28, 2026". Shown with a calendar icon. */
  date?: React.ReactNode;
  /** Reading time in minutes. */
  minutes?: number;
  tags?: readonly string[];
};

/** One post in a list. The whole row is the link, and the title underlines on hover. Rows share borders when stacked. */
export function PostRow({ title, description, date, minutes, tags = [], className, ...props }: PostRowProps) {
  const meta = date != null || minutes != null || tags.length > 0;
  return (
    <a
      className={cn(
        "group block border-t border-neutral-200 py-5 text-inherit no-underline last-of-type:border-b dark:border-neutral-800",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:focus-visible:outline-indigo-400",
        className,
      )}
      {...props}
    >
      <h3 className="text-base leading-6 font-semibold tracking-[-0.01em] underline-offset-3 group-hover:underline">{title}</h3>
      {description != null && (
        <p className="mt-0.5 text-sm leading-5 text-neutral-600 dark:text-neutral-400">{description}</p>
      )}
      {meta && (
        <div className="mt-2 flex flex-wrap items-center gap-2 text-[13px] leading-5 text-neutral-400 tabular-nums dark:text-neutral-500">
          {date != null && (
            <span className="inline-flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M8 2v4M16 2v4" />
                <rect width="18" height="18" x="3" y="4" rx="2" />
                <path d="M3 10h18" />
              </svg>
              {date}
            </span>
          )}
          {minutes != null && <span>{minutes} min</span>}
          {tags.map((tag) => (
            <span key={tag} className="inline-flex h-5 items-center rounded-full bg-neutral-200/70 px-2 text-xs text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400">
              #{tag}
            </span>
          ))}
        </div>
      )}
    </a>
  );
}
