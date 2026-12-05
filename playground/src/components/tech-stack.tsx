import * as React from "react";

import { cn } from "@/lib/utils";

export type Tech = {
  name: string;
  /** A 24×24-viewBox SVG drawn with currentColor, such as a simple-icons path. Sized for you. */
  icon: React.ReactNode;
};

type ListProps = Omit<React.ComponentProps<"ul">, "children"> & { stack: readonly Tech[] };

/** Dashed icon tiles for a project's stack. Past `limit`, the rest collapse into a "+N" tile whose tooltip names them. */
export function TechRow({ stack, limit, className, ...props }: ListProps & { limit?: number }) {
  const shown = limit ? stack.slice(0, limit) : stack;
  const rest = stack.slice(shown.length);
  const tile = "inline-flex h-8 items-center justify-center rounded-[9px] border border-dashed border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950";
  return (
    <ul aria-label="Stack" className={cn("flex flex-wrap gap-1.5", className)} {...props}>
      {shown.map((tech) => (
        <li key={tech.name} title={tech.name} className={cn(tile, "w-8 [&_svg]:size-4")}>
          {tech.icon}
          <span className="sr-only">{tech.name}</span>
        </li>
      ))}
      {rest.length > 0 && (
        <li title={rest.map((t) => t.name).join(", ")} className={cn(tile, "px-2 text-xs text-neutral-500 dark:text-neutral-400")}>
          <span aria-hidden>+{rest.length}</span>
          <span className="sr-only">and {rest.map((t) => t.name).join(", ")}</span>
        </li>
      )}
    </ul>
  );
}

/** The same stack as small labelled chips, for a detail view. */
export function TechList({ stack, className, ...props }: ListProps) {
  return (
    <ul className={cn("flex flex-wrap gap-1", className)} {...props}>
      {stack.map((tech) => (
        <li key={tech.name}
          className="inline-flex h-6 items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-100 px-2 text-[11.5px] dark:border-neutral-800 dark:bg-neutral-950 [&_svg]:size-3">
          {tech.icon}
          {tech.name}
        </li>
      ))}
    </ul>
  );
}
