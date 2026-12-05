import * as React from "react";

import { cn } from "@/lib/utils";

export type SocialLink = {
  label: string;
  href: string;
  /** A 15px icon drawn with currentColor. */
  icon: React.ReactNode;
  /** Opens in a new tab. Defaults to true for http(s) links. */
  external?: boolean;
};

export type SiteFooterProps = React.ComponentProps<"footer"> & {
  /** The left-hand line, such as "© 2026 Ada Lovelace. All rights reserved." */
  copyright: React.ReactNode;
  links: readonly SocialLink[];
};

/** A bordered page footer: copyright line on the left, a row of square icon links on the right. Stacks on phones. */
export function SiteFooter({ copyright, links, className, ...props }: SiteFooterProps) {
  return (
    <footer className={cn("mt-8 border-t border-neutral-200 pb-8 dark:border-neutral-800", className)} {...props}>
      <div className="flex flex-col-reverse items-start gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-5 text-neutral-500 max-[359px]:text-[13px] dark:text-neutral-400">{copyright}</p>
        <ul className="flex flex-wrap gap-2">
          {links.map((link) => {
            const external = link.external ?? /^https?:/.test(link.href);
            return (
              <li key={link.label}>
                <a href={link.href} aria-label={link.label} title={link.label}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={cn(
                    "inline-flex size-8 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-950/[0.03] text-neutral-500 transition-colors duration-150",
                    "hover:border-neutral-300 hover:text-neutral-950 dark:border-neutral-800 dark:bg-neutral-50/[0.03] dark:text-neutral-400 dark:hover:border-neutral-600 dark:hover:text-neutral-100",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:focus-visible:outline-indigo-400 [&_svg]:size-[15px]",
                  )}>
                  {link.icon}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}
