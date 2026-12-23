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

// Phosphor Icons (MIT), regular weight.
const COPY =
  "M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z";
const CHECK =
  "M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z";

function CopyButton({ row, onCopy }: { row: ValueRow; onCopy?: (row: ValueRow) => void }) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <button
      type="button"
      aria-label={`Copy ${row.label}`}
      title="Copy"
      onClick={() =>
        navigator.clipboard.writeText(row.value).then(() => {
          setCopied(true);
          onCopy?.(row);
          clearTimeout(timer.current);
          timer.current = setTimeout(() => setCopied(false), 1400);
        }, () => {})
      }
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100",
        "focus-visible:outline-2 focus-visible:outline-neutral-900 motion-safe:active:scale-97 dark:focus-visible:outline-neutral-100",
      )}
    >
      <svg width="16" height="16" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
        <path d={copied ? CHECK : COPY} />
      </svg>
      <span aria-live="polite" className="sr-only">{copied && "Copied"}</span>
    </button>
  );
}

/**
 * Label, value and Copy button rows for calculator or inspector output. In a narrow container
 * the value drops under its label so long values (IPv6, hashes) get the full width.
 */
export function ValueRows({ rows, onCopy, className, ...props }: ValueRowsProps) {
  return (
    <dl className={cn("@container m-0 flex flex-col p-2", className)} {...props}>
      {rows.map((row) => (
        <div key={row.label}
          className="grid min-h-9 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 rounded-lg pr-1 pl-3 hover:bg-neutral-100 @md:grid-cols-[128px_minmax(0,1fr)_auto] dark:hover:bg-neutral-900">
          <dt className="col-start-1 row-start-1 text-[13px] text-neutral-600 dark:text-neutral-400">{row.label}</dt>
          <dd className="col-span-2 col-start-1 row-start-2 m-0 pr-3 pb-2 font-mono text-[13px] [overflow-wrap:anywhere] whitespace-pre-wrap text-neutral-900 select-all @md:col-span-1 @md:col-start-2 @md:row-start-1 @md:py-2 @md:pr-0 dark:text-neutral-100">
            {row.value}
            {row.hint && <span className="ml-2 font-sans text-xs text-neutral-600 select-none dark:text-neutral-400">{row.hint}</span>}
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
