"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export type HistoryItem = {
  id: string;
  title: string;
  /** Muted text after the title, such as where the item came from. */
  detail?: string;
  icon?: React.ReactNode;
  /** Milliseconds since the epoch. */
  createdAt: number;
};

export type HistoryDialogProps<T extends HistoryItem> = {
  open: boolean;
  onClose: () => void;
  /** Shown in the order given. */
  items: readonly T[];
  onSelect: (item: T) => void;
  onDelete?: (item: T) => void;
  title?: string;
  empty?: React.ReactNode;
  /** Small print under the list, such as where items are kept. */
  footer?: React.ReactNode;
  className?: string;
};

const button = "flex size-8 shrink-0 items-center justify-center rounded-lg text-neutral-600 focus-visible:outline-2 focus-visible:outline-neutral-900 dark:text-neutral-400 dark:focus-visible:outline-neutral-100";

// Phosphor Icons (MIT), regular weight.
const CLOSE = "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z";
const TRASH = "M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z";

function Icon({ d }: { d: string }) {
  return <svg width="16" height="16" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d={d} /></svg>;
}

function ago(ms: number) {
  const seconds = Math.round((ms - Date.now()) / 1000);
  const past = Math.abs(seconds);
  const format = new Intl.RelativeTimeFormat(undefined, { numeric: "auto" });
  if (past < 45) return "just now";
  if (past < 3600) return format.format(Math.round(seconds / 60), "minute");
  if (past < 86400) return format.format(Math.round(seconds / 3600), "hour");
  if (past < 86400 * 7) return format.format(Math.round(seconds / 86400), "day");
  return new Date(ms).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

/** Saved items in a modal: one row each, with its age and a delete button. */
export function HistoryDialog<T extends HistoryItem>({ open, onClose, items, onSelect, onDelete, title = "History", empty = "Nothing yet.", footer, className }: HistoryDialogProps<T>) {
  const dialog = React.useRef<HTMLDialogElement>(null);
  const headingId = React.useId();

  React.useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={headingId}
      onClose={onClose}
      // The content covers the whole dialog, so a click on the element itself is on the backdrop.
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={cn(
        "m-auto w-[calc(100%-2rem)] max-w-[560px] overflow-hidden rounded-xl border border-neutral-300 bg-white text-neutral-900 shadow-2xl dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100",
        "translate-y-2 opacity-0 transition-[opacity,translate,overlay,display] transition-discrete duration-240 ease-[cubic-bezier(0.65,0,0.35,1)] open:translate-y-0 open:opacity-100 motion-reduce:transition-none starting:open:translate-y-2 starting:open:opacity-0",
        "backdrop:bg-black/40 backdrop:opacity-0 backdrop:transition-[opacity,overlay,display] backdrop:transition-discrete backdrop:duration-240 open:backdrop:opacity-100 motion-reduce:backdrop:transition-none starting:open:backdrop:opacity-0 dark:backdrop:bg-black/70",
        className,
      )}
    >
      <div className="flex max-h-[70dvh] flex-col">
        <div className="flex h-14 shrink-0 items-center justify-between pr-3 pl-5">
          <h2 id={headingId} className="text-sm font-semibold">
            {title} <span className="ml-2 text-xs font-normal text-neutral-600 dark:text-neutral-400">{items.length} saved</span>
          </h2>
          <button type="button" aria-label="Close" onClick={onClose} className={cn(button, "hover:bg-neutral-100 hover:text-neutral-900 dark:hover:bg-neutral-800 dark:hover:text-neutral-100")}>
            <Icon d={CLOSE} />
          </button>
        </div>
        {items.length === 0 ? (
          <div className="px-5 pb-5 text-[13px] text-neutral-600 dark:text-neutral-400">{empty}</div>
        ) : (
          <ul className="min-h-0 overflow-y-auto overscroll-contain px-2 pb-2">
            {items.map((item) => (
              <li key={item.id} className="group flex items-center rounded-md pr-0.5 hover:bg-neutral-100 dark:hover:bg-neutral-800">
                <button
                  type="button"
                  onClick={() => onSelect(item)}
                  className="flex h-9 min-w-0 flex-1 items-center gap-3 rounded-md px-3 text-left text-[13px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100"
                >
                  {item.icon && <span aria-hidden="true" className="flex shrink-0 text-neutral-600 dark:text-neutral-400 [&>svg]:size-[18px]">{item.icon}</span>}
                  <span className="min-w-0 flex-1 truncate">
                    {item.title}
                    {item.detail && <span className="text-neutral-600 dark:text-neutral-400"> · {item.detail}</span>}
                  </span>
                  {/* The server's clock and locale can differ from the browser's. */}
                  <time suppressHydrationWarning dateTime={new Date(item.createdAt).toISOString()} className="shrink-0 text-xs text-neutral-600 tabular-nums dark:text-neutral-400">
                    {ago(item.createdAt)}
                  </time>
                </button>
                {onDelete && (
                  <button
                    type="button"
                    aria-label={`Delete ${item.title}`}
                    title="Delete"
                    onClick={() => onDelete(item)}
                    className={cn(button, "opacity-0 group-hover:opacity-100 hover:bg-red-100 hover:text-red-700 focus-visible:opacity-100 pointer-coarse:opacity-100 dark:hover:bg-red-950 dark:hover:text-red-300")}
                  >
                    <Icon d={TRASH} />
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
        {footer && <div className="shrink-0 px-5 pt-2 pb-4 text-xs text-neutral-600 dark:text-neutral-400">{footer}</div>}
      </div>
    </dialog>
  );
}
