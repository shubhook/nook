"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export type ExportAction = {
  id: string;
  label: string;
  icon?: "download" | "copy" | "link";
  disabled?: boolean;
  /** Runs inside the click handler, so clipboard writes keep their permission. */
  onSelect: () => void;
};

export type ExportMenuProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** The first action is the button. The rest go in the menu beside it. */
  actions: readonly [ExportAction, ...ExportAction[]];
  /** The file name. With `onNameChange`, the menu starts with a field to edit it. */
  name?: string;
  onNameChange?: (name: string) => void;
};

// Phosphor Icons (MIT), regular weight.
const ICONS = {
  download: "M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40a8,8,0,0,0-11.32-11.32L136,124.69V32a8,8,0,0,0-16,0v92.69L93.66,98.34a8,8,0,0,0-11.32,11.32Z",
  copy: "M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z",
  link: "M240,88.23a54.43,54.43,0,0,1-16,37L189.25,160a54.27,54.27,0,0,1-38.63,16h-.05A54.63,54.63,0,0,1,96,119.84a8,8,0,0,1,16,.45A38.62,38.62,0,0,0,150.58,160h0a38.39,38.39,0,0,0,27.31-11.31l34.75-34.75a38.63,38.63,0,0,0-54.63-54.63l-11,11A8,8,0,0,1,135.7,59l11-11A54.65,54.65,0,0,1,224,48,54.86,54.86,0,0,1,240,88.23ZM109,185.66l-11,11A38.41,38.41,0,0,1,70.6,208h0a38.63,38.63,0,0,1-27.29-65.94L78,107.31A38.63,38.63,0,0,1,144,135.71a8,8,0,0,0,16,.45A54.86,54.86,0,0,0,144,96a54.65,54.65,0,0,0-77.27,0L32,130.75A54.62,54.62,0,0,0,70.56,224h0a54.28,54.28,0,0,0,38.64-16l11-11A8,8,0,0,0,109,185.66Z",
  caret: "M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z",
};

function Icon({ name, size = 16 }: { name: keyof typeof ICONS; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" className="shrink-0">
      <path d={ICONS[name]} />
    </svg>
  );
}

const solid = cn(
  "inline-flex h-8 items-center bg-neutral-900 text-white hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-white",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100",
);

/** The main export as one click, with the file name and the other exports in a menu beside it. */
export function ExportMenu({ actions, name = "", onNameChange, className, ...props }: ExportMenuProps) {
  const [open, setOpen] = React.useState(false);
  const root = React.useRef<HTMLDivElement>(null);
  const trigger = React.useRef<HTMLButtonElement>(null);
  const menu = React.useRef<HTMLDivElement>(null);
  const menuId = React.useId();
  const [main, ...rest] = actions;
  const hasMenu = rest.length > 0 || !!onNameChange;

  const items = () => [...(menu.current?.querySelectorAll<HTMLButtonElement>("[role=menuitem]:not(:disabled)") ?? [])];
  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  React.useEffect(() => {
    if (!open) return;
    items()[0]?.focus();
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open]);

  function onMenuKey(e: React.KeyboardEvent) {
    const list = items();
    const at = list.indexOf(document.activeElement as HTMLButtonElement);
    const go = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: -1 }[e.key];
    if (go === undefined) return;
    e.preventDefault();
    list.at(go % list.length)?.focus();
  }

  return (
    <div
      ref={root}
      className={cn("relative flex w-max", className)}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        e.stopPropagation();
        close();
      }}
      {...props}
    >
      <button
        type="button"
        disabled={main.disabled}
        onClick={main.onSelect}
        className={cn(
          solid,
          "gap-2 pr-3 pl-2.5 text-[13px] font-medium whitespace-nowrap",
          "disabled:bg-neutral-200 disabled:text-neutral-500 dark:disabled:bg-neutral-800 dark:disabled:text-neutral-400",
          hasMenu ? "rounded-l-lg" : "rounded-lg",
        )}
      >
        <Icon name={main.icon ?? "download"} />
        {main.label}
      </button>
      {hasMenu && (
        <button
          ref={trigger}
          type="button"
          aria-label="More ways to export"
          title="More ways to export"
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={open ? menuId : undefined}
          onClick={() => setOpen(!open)}
          className={cn(solid, "ml-px w-7 justify-center rounded-r-lg")}
        >
          <span className={cn("transition-transform duration-280 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none", open && "rotate-180")}>
            <Icon name="caret" size={12} />
          </span>
        </button>
      )}

      {open && (
        <div
          onBlur={(e) => {
            if (e.relatedTarget && !root.current?.contains(e.relatedTarget)) setOpen(false);
          }}
          className={cn(
            "absolute top-[calc(100%+8px)] right-0 z-40 w-60 origin-top-right rounded-xl border border-neutral-300 bg-white p-1.5 text-neutral-900 shadow-xl dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:shadow-black/80",
            "transition-[opacity,scale] duration-240 ease-[cubic-bezier(0.65,0,0.35,1)] motion-safe:starting:scale-97 starting:opacity-0",
          )}
        >
          {onNameChange && (
            <label className="mb-1.5 flex h-8 items-center gap-2 rounded-md bg-neutral-100 px-2.5 text-[13px] dark:bg-neutral-800">
              <span className="shrink-0 text-neutral-600 dark:text-neutral-400">Name</span>
              <input
                value={name}
                onChange={(e) => onNameChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    close();
                  } else if ((e.key === "Tab" && !e.shiftKey) || e.key === "ArrowDown") {
                    // Menu items are out of the tab order, so step into them here.
                    const first = items()[0];
                    if (!first) return;
                    e.preventDefault();
                    first.focus();
                  }
                }}
                placeholder="Untitled"
                spellCheck={false}
                autoComplete="off"
                className="h-full min-w-0 flex-1 bg-transparent text-right outline-none placeholder:text-neutral-500 dark:placeholder:text-neutral-400"
              />
            </label>
          )}
          <div ref={menu} id={menuId} role="menu" aria-label="More ways to export" onKeyDown={onMenuKey}>
            {rest.map((action) => (
              <button
                key={action.id}
                role="menuitem"
                tabIndex={-1}
                type="button"
                disabled={action.disabled}
                onClick={() => {
                  close();
                  action.onSelect();
                }}
                className="flex h-8 w-full items-center gap-2.5 rounded-md px-2.5 text-left text-[13px] text-neutral-600 outline-none hover:bg-neutral-100 hover:text-neutral-900 focus:bg-neutral-100 focus:text-neutral-900 disabled:pointer-events-none disabled:opacity-40 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100 dark:focus:bg-neutral-800 dark:focus:text-neutral-100"
              >
                <Icon name={action.icon ?? "download"} />
                {action.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
