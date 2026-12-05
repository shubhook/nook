"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export type ValueRow = {
  label: string;
  value: string;
  /** Hides the Copy button, for example on counts. */
  noCopy?: boolean;
  /** Muted note after the value. */
  hint?: React.ReactNode;
};

export type ValueRowsProps = Omit<React.ComponentProps<"dl">, "children"> & {
  rows: readonly ValueRow[];
  /** Called after a successful copy, for example to show a toast. */
  onCopy?: (row: ValueRow) => void;
};

function CopyButton({ row, onCopy }: { row: ValueRow; onCopy?: (row: ValueRow) => void }) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <button
      type="button"
      aria-label={`Copy ${row.label}`}
      onClick={() =>
        navigator.clipboard.writeText(row.value).then(() => {
          setCopied(true);
          onCopy?.(row);
          clearTimeout(timer.current);
          timer.current = setTimeout(() => setCopied(false), 1400);
        }, () => {})
      }
      className={cn(
        "inline-flex h-8 shrink-0 items-center rounded-xl px-2 text-xs text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100",
        "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-zinc-500 motion-safe:active:scale-97",
      )}
    >
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}

/**
 * Label, value and Copy button rows for calculator or inspector output. In a narrow container
 * the value drops under its label so long values (IPv6, hashes) get the full width.
 */
export function ValueRows({ rows, onCopy, className, ...props }: ValueRowsProps) {
  return (
    <dl className={cn("@container m-0 flex flex-col", className)} {...props}>
      {rows.map((row) => (
        <div key={row.label}
          className="grid min-h-11 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 border-b border-zinc-200 py-1 pr-1 pl-4 last:border-b-0 @md:grid-cols-[128px_minmax(0,1fr)_auto] dark:border-zinc-800">
          <dt className="col-start-1 row-start-1 text-xs text-zinc-500 dark:text-zinc-400">{row.label}</dt>
          <dd className="col-span-2 col-start-1 row-start-2 m-0 pr-3 pb-2 font-mono text-[13px] [overflow-wrap:anywhere] whitespace-pre-wrap text-zinc-900 select-all @md:col-span-1 @md:col-start-2 @md:row-start-1 @md:pr-0 @md:pb-0 dark:text-zinc-100">
            {row.value}
            {row.hint && <span className="ml-2 font-sans text-xs text-zinc-500 select-none dark:text-zinc-400">{row.hint}</span>}
          </dd>
          <div className="col-start-2 row-start-1 flex h-8 justify-end @md:col-start-3">{!row.noCopy && <CopyButton row={row} onCopy={onCopy} />}</div>
        </div>
      ))}
    </dl>
  );
}

/** The rows as "label: value" lines, for a Copy-all button or a download. */
export function rowsText(rows: readonly ValueRow[]) {
  return rows.map((r) => `${r.label}: ${r.value}`).join("\n");
}
