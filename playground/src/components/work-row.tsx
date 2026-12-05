import * as React from "react";

import { cn } from "@/lib/utils";

export type WorkRowProps = React.ComponentProps<"a"> & {
  href: string;
  /** Company or project name. */
  org: React.ReactNode;
  /** One line under the name, such as the role or what the project is. */
  subtitle: React.ReactNode;
  /** Dates on the right, such as "2024 – now". */
  when: React.ReactNode;
  /** Shows an anvil after the name to mark work still in development. */
  inDevelopment?: boolean;
};

/** One job or project in a work list. The whole row is the link. Rows share borders when stacked. */
export function WorkRow({ org, subtitle, when, inDevelopment, className, ...props }: WorkRowProps) {
  return (
    <a
      className={cn(
        "group grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 border-t border-neutral-200 py-4 text-inherit no-underline last-of-type:border-b dark:border-neutral-800",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:focus-visible:outline-indigo-400",
        className,
      )}
      {...props}
    >
      <div className="min-w-0">
        <div className="flex items-center gap-2 text-base leading-6 font-semibold">
          <span className="underline-offset-3 group-hover:underline">{org}</span>
          {inDevelopment && (
            // Anvil from Material Design Icons (Apache 2.0).
            <svg viewBox="0 0 24 24" width="18" height="18" role="img" aria-label="In development" className="shrink-0 fill-yellow-700 dark:fill-orange-300">
              <title>In development</title>
              <path d="M9 5v5c4.03 2.47-.56 4.97-3 6v3h15v-3c-6.41-2.73-3.53-7 1-8V5zM2 6c.81 2.13 2.42 3.5 5 4V6z" />
            </svg>
          )}
        </div>
        <div className="mt-0.5 text-sm leading-5 text-neutral-600 dark:text-neutral-400">{subtitle}</div>
      </div>
      <div className="text-right text-[13px] leading-6 whitespace-nowrap text-neutral-500 tabular-nums dark:text-neutral-400">{when}</div>
    </a>
  );
}
