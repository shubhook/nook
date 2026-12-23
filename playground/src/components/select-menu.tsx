"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export type SelectOption<T extends string> = { value: T; label: string };

export type SelectMenuProps<T extends string> = Omit<React.ComponentProps<"button">, "value" | "onChange" | "children"> & {
  value: T;
  options: readonly SelectOption<T>[];
  onChange: (value: T) => void;
};

const GAP = 4;
const MAX_HEIGHT = 320;

// Phosphor Icons (MIT), regular weight.
const CARET = "M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z";
const CHECK = "M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z";

/**
 * A select whose open list matches the rest of the UI. The list is a native popover, so it sits
 * above everything and no parent clips it. It opens upward when there is no room below.
 */
export function SelectMenu<T extends string>({ value, options, onChange, className, ...props }: SelectMenuProps<T>) {
  const listId = React.useId();
  const trigger = React.useRef<HTMLButtonElement>(null);
  const list = React.useRef<HTMLUListElement>(null);
  const typed = React.useRef({ text: "", at: 0 });
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(0);
  const selected = options.findIndex((o) => o.value === value);
  const last = options.length - 1;

  function show() {
    setActive(Math.max(0, selected));
    setOpen(true);
  }
  function pick(i: number) {
    setOpen(false);
    trigger.current?.focus();
    if (options[i]) onChange(options[i].value);
  }

  React.useLayoutEffect(() => {
    const button = trigger.current;
    const menu = list.current;
    if (!open || !button || !menu) return;
    const place = () => {
      const r = button.getBoundingClientRect();
      const below = innerHeight - r.bottom - GAP - 12;
      const above = r.top - GAP - 12;
      const up = below < Math.min(200, menu.scrollHeight) && above > below;
      Object.assign(menu.style, {
        left: `${r.left}px`,
        minWidth: `${r.width}px`,
        top: up ? "auto" : `${r.bottom + GAP}px`,
        bottom: up ? `${innerHeight - r.top + GAP}px` : "auto",
        maxHeight: `${Math.min(MAX_HEIGHT, up ? above : below)}px`,
        transformOrigin: up ? "bottom" : "top",
      });
    };
    menu.showPopover();
    place();
    // A press outside closes the list and leaves focus with what was pressed.
    const onPointer = (e: PointerEvent) => {
      if (!button.contains(e.target as Node) && !menu.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  React.useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  function onKeyDown(e: React.KeyboardEvent) {
    if (!open) {
      if (!["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) return;
      e.preventDefault();
      return show();
    }
    const go = { ArrowDown: Math.min(last, active + 1), ArrowUp: Math.max(0, active - 1), Home: 0, End: last }[e.key];
    if (go !== undefined) setActive(go);
    else if (e.key === "Enter" || e.key === " ") pick(active);
    else if (e.key === "Escape") {
      e.stopPropagation();
      setOpen(false);
    } else if (e.key === "Tab") return setOpen(false);
    else if (e.key.length === 1 && !e.metaKey && !e.ctrlKey) {
      // Letters typed within 600ms of each other search as one word.
      const now = Date.now();
      typed.current = { text: (now - typed.current.at < 600 ? typed.current.text : "") + e.key.toLowerCase(), at: now };
      const found = options.findIndex((o) => o.label.toLowerCase().startsWith(typed.current.text));
      if (found >= 0) setActive(found);
    } else return;
    e.preventDefault();
  }

  return (
    <>
      <button
        type="button"
        {...props}
        ref={trigger}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className={cn(
          "flex h-8 w-full items-center justify-between gap-1 rounded-lg border bg-neutral-100 px-2.5 text-left text-[13px] whitespace-nowrap text-neutral-900 disabled:opacity-40 dark:bg-neutral-900 dark:text-neutral-100",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100",
          open ? "border-neutral-500 dark:border-neutral-400" : "border-neutral-200 hover:border-neutral-300 dark:border-neutral-800 dark:hover:border-neutral-700",
          className,
        )}
      >
        <span className="min-w-0 truncate">{options[selected]?.label ?? value}</span>
        <svg
          width="12" height="12" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"
          className={cn("shrink-0 text-neutral-600 transition-transform duration-280 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none dark:text-neutral-400", open && "rotate-180")}
        >
          <path d={CARET} />
        </svg>
      </button>
      {open && (
        <ul
          ref={list}
          id={listId}
          role="listbox"
          popover="manual"
          aria-label={props["aria-label"]}
          className={cn(
            "fixed m-0 overflow-y-auto rounded-[10px] border border-neutral-300 bg-white p-1 shadow-xl dark:border-neutral-700 dark:bg-neutral-950 dark:shadow-black/80",
            "transition-[opacity,scale] duration-240 ease-[cubic-bezier(0.65,0,0.35,1)] motion-safe:starting:scale-97 starting:opacity-0",
          )}
        >
          {options.map((option, i) => (
            <li
              key={option.value}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === selected}
              onPointerMove={() => setActive(i)}
              onClick={() => pick(i)}
              className={cn(
                "flex h-7 cursor-default items-center justify-between gap-2 rounded-md px-2 text-[13px]",
                i === active && "bg-neutral-100 dark:bg-neutral-800",
                i === selected ? "text-neutral-900 dark:text-neutral-100" : "text-neutral-600 dark:text-neutral-400",
              )}
            >
              <span className="truncate">{option.label}</span>
              {i === selected && (
                <svg width="16" height="16" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" className="shrink-0"><path d={CHECK} /></svg>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
