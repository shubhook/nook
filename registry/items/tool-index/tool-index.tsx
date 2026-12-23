"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export type IndexItem = {
  id: string;
  title: string;
  /** Heading the item is listed under. */
  group: string;
  icon?: React.ReactNode;
  /** Extra words the search matches. */
  keywords?: string;
};

export type ToolIndexProps<T extends IndexItem> = Omit<React.ComponentProps<"div">, "onSelect" | "children"> & {
  items: readonly T[];
  /** `text` is set when the item was picked for pasted text. */
  onSelect: (item: T, text?: string) => void;
  /** Called as the marker moves to an item, for example to show a preview of it. */
  onPoint?: (item: T) => void;
  /** The id of the page you are on. */
  current?: string;
  /** Ids of the items that can open this text, best first. Turns on pasting anywhere on the page. */
  match?: (text: string) => readonly string[];
  /** Gets a file dropped or pasted anywhere on the page. */
  onFile?: (file: File) => void;
  placeholder?: string;
};

// Phosphor Icons (MIT), regular weight.
const SEARCH = "M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z";
const CLOSE = "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z";

function search<T extends IndexItem>(items: readonly T[], query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = items.filter((item) => {
    const text = `${item.title} ${item.group} ${item.keywords ?? ""}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
  // Titles that start with the query come first.
  const rank = (item: T) => (item.title.toLowerCase().startsWith(words.join(" ")) ? 0 : 1);
  return found.sort((a, b) => rank(a) - rank(b));
}

/**
 * Every destination on one screen, in groups, under a search field. A small groove slides to the
 * item you point at. With `match`, pasting text anywhere lists the items that can open it.
 */
export function ToolIndex<T extends IndexItem>({
  items, onSelect, onPoint, current, match, onFile, placeholder = match ? "Search, or paste anything" : "Search", className, ...props
}: ToolIndexProps<T>) {
  const [query, setQuery] = React.useState("");
  const [pasted, setPasted] = React.useState<string>();
  const [pointed, setPointed] = React.useState(current ?? items[0]?.id);
  const field = React.useRef<HTMLInputElement>(null);
  const list = React.useRef<HTMLDivElement>(null);
  const groove = React.useRef<SVGSVGElement>(null);

  const searching = pasted !== undefined || query.trim() !== "";
  const resultsFor = (q: string, text?: string) =>
    text === undefined ? search(items, q) : (match?.(text) ?? []).flatMap((id) => items.find((item) => item.id === id) ?? []);
  const results = searching ? resultsFor(query, pasted) : [];
  const active = searching ? (results.find((item) => item.id === pointed) ?? results[0]) : items.find((item) => item.id === pointed);

  function point(item: T) {
    if (item.id === pointed) return;
    setPointed(item.id);
    onPoint?.(item);
  }
  function change(nextQuery: string, nextPasted?: string) {
    setQuery(nextQuery);
    setPasted(nextPasted);
    if (!nextQuery.trim() && nextPasted === undefined) return;
    const first = resultsFor(nextQuery, nextPasted)[0];
    if (first) point(first);
  }

  function onPaste(e: ClipboardEvent) {
    const target = e.target as HTMLElement;
    // Other fields on the page keep their own paste.
    if (target !== field.current && target.closest?.("input, textarea, [contenteditable]")) return;
    const text = e.clipboardData?.getData("text/plain") ?? "";
    const file = e.clipboardData?.files[0];
    if (file && !text && onFile) onFile(file);
    else if (text.trim() && match?.(text).length) change("", text);
    else if (text.trim() && match && target !== field.current) change(text.trim().slice(0, 200));
    else return;
    e.preventDefault();
    field.current?.focus();
  }
  function onDrop(e: DragEvent) {
    const file = e.dataTransfer?.files[0];
    if (!file || !onFile) return;
    e.preventDefault();
    onFile(file);
  }

  const latest = React.useRef({ onPaste, onDrop });
  React.useEffect(() => { latest.current = { onPaste, onDrop }; });
  const takesFiles = !!onFile;
  const takesPaste = !!match || takesFiles;
  React.useEffect(() => {
    if (!takesPaste) return;
    const paste = (e: ClipboardEvent) => latest.current.onPaste(e);
    window.addEventListener("paste", paste);
    return () => window.removeEventListener("paste", paste);
  }, [takesPaste]);
  React.useEffect(() => {
    if (!takesFiles) return;
    const over = (e: DragEvent) => { if (e.dataTransfer?.types.includes("Files")) e.preventDefault(); };
    const drop = (e: DragEvent) => latest.current.onDrop(e);
    window.addEventListener("dragover", over);
    window.addEventListener("drop", drop);
    return () => {
      window.removeEventListener("dragover", over);
      window.removeEventListener("drop", drop);
    };
  }, [takesFiles]);

  // Moves the groove beside the active row, after every render and whenever the list changes size.
  const place = React.useCallback(() => {
    const row = list.current?.querySelector<HTMLElement>("[data-active]");
    if (!groove.current) return;
    groove.current.style.opacity = row ? "1" : "0";
    if (row) groove.current.style.transform = `translate(${row.offsetLeft}px, ${row.offsetTop + row.offsetHeight / 2 - 2}px)`;
  }, []);
  React.useLayoutEffect(place);
  React.useEffect(() => {
    if (!list.current) return;
    const observer = new ResizeObserver(place);
    observer.observe(list.current);
    return () => observer.disconnect();
  }, [place]);

  const row = (item: T) => (
    <button
      key={item.id}
      type="button"
      data-active={item === active ? "" : undefined}
      aria-current={item.id === current ? "page" : undefined}
      onClick={() => onSelect(item, pasted)}
      // A finger may be scrolling the list, so only a mouse points.
      onPointerEnter={(e) => { if (e.pointerType === "mouse") point(item); }}
      onFocus={() => point(item)}
      className={cn(
        "flex h-9 w-full items-center gap-3 rounded-lg pl-4 text-left text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100",
        item === active ? "text-neutral-900 dark:text-neutral-100" : "text-neutral-600 dark:text-neutral-400",
      )}
    >
      {item.icon && <span aria-hidden="true" className="flex shrink-0 [&>svg]:size-[18px]">{item.icon}</span>}
      <span className="truncate">{item.title}</span>
    </button>
  );
  const heading = "mb-1 pl-4 text-[13px] leading-6 text-neutral-500 dark:text-neutral-400";

  return (
    <div className={className} {...props}>
      <label className="flex h-10 items-center gap-3 rounded-[10px] bg-neutral-100 pr-3 pl-4 text-neutral-600 focus-within:outline-1 focus-within:outline-neutral-400 dark:bg-neutral-900 dark:text-neutral-400 dark:focus-within:outline-neutral-600">
        <svg width="16" height="16" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" className="shrink-0"><path d={SEARCH} /></svg>
        <input
          ref={field}
          type="search"
          aria-label={placeholder}
          placeholder={placeholder}
          // The field shows one line, so a long paste needs only its start.
          value={pasted?.trim().slice(0, 200) ?? query}
          onChange={(e) => change(e.target.value)}
          onKeyDown={(e) => {
            const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
            if (e.key === "Escape" && searching) {
              e.stopPropagation();
              change("");
            } else if (e.key === "Enter" && active && searching) onSelect(active, pasted);
            else if (step && active && searching) point(results[Math.max(0, Math.min(results.length - 1, results.indexOf(active) + step))]);
            else return;
            e.preventDefault();
          }}
          spellCheck={false}
          autoComplete="off"
          enterKeyHint="go"
          // 16px on phones, so iOS doesn't zoom the page when the field takes focus.
          className="h-full min-w-0 flex-1 bg-transparent text-base text-neutral-900 outline-none placeholder:text-neutral-600 sm:text-sm dark:text-neutral-100 dark:placeholder:text-neutral-400 [&::-webkit-search-cancel-button]:hidden"
        />
        {searching && (
          <button type="button" aria-label="Clear search" onClick={() => { change(""); field.current?.focus(); }} className="flex size-6 items-center justify-center rounded-md hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-neutral-900 dark:hover:text-neutral-100 dark:focus-visible:outline-neutral-100">
            <svg width="14" height="14" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d={CLOSE} /></svg>
          </button>
        )}
      </label>
      <p aria-live="polite" className="sr-only">{searching && (active ? active.title : "No results")}</p>

      <div ref={list} className="relative mt-5">
        <svg
          ref={groove}
          aria-hidden="true"
          viewBox="0 0 12 4"
          className="pointer-events-none absolute top-0 left-0 h-1 w-3 fill-neutral-900 transition-transform duration-280 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none dark:fill-neutral-100"
        >
          <path d="M0 0h7l5 2-5 2H0z" />
        </svg>
        {searching ? (
          <>
            {pasted !== undefined && <h2 className={heading}>Open it in</h2>}
            {results.map(row)}
            {results.length === 0 && <p className="px-4 py-2 text-sm text-neutral-600 dark:text-neutral-400">Nothing matches "{query.trim()}".</p>}
          </>
        ) : (
          <div className="grid grid-cols-2 gap-x-6 gap-y-6 max-sm:gap-x-2">
            {[...new Set(items.map((item) => item.group))].map((group) => (
              <section key={group} aria-label={group} className="min-w-0">
                <h2 className={heading}>{group}</h2>
                {items.filter((item) => item.group === group).map(row)}
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
