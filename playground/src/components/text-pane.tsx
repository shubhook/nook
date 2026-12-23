"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export type TextPaneProps = Omit<React.ComponentProps<"textarea">, "value" | "onChange" | "wrap"> & {
  /** The pane's title and the textarea's accessible name. */
  label: string;
  value: string;
  onChange: (value: string) => void;
  /** Wrap long lines instead of scrolling sideways. */
  wrap?: boolean;
  /** The largest file a drop opens, in bytes. */
  maxFileSize?: number;
};

const ghost = cn(
  "h-8 shrink-0 rounded-lg px-3 text-[13px] text-neutral-600 transition-[background-color,color,scale] duration-150 hover:bg-neutral-200 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100",
  "focus-visible:outline-2 focus-visible:outline-neutral-900 motion-safe:active:scale-97 dark:focus-visible:outline-neutral-100",
);

const count = (n: number, unit: string) => `${n.toLocaleString("en-US")} ${unit}${n === 1 ? "" : "s"}`;

/**
 * A titled text input that fills its box. The header counts characters and lines and has one
 * button: Paste while the field is empty, Clear once it isn't. Clear offers Undo until you type
 * again. A text file dropped on the field replaces its content.
 */
export function TextPane({ label, value, onChange, wrap = false, maxFileSize = 5e6, className, onDrop, onDragOver, ...props }: TextPaneProps) {
  const field = React.useRef<HTMLTextAreaElement>(null);
  const [cleared, setCleared] = React.useState("");
  const [error, setError] = React.useState("");

  function change(next: string) {
    setCleared("");
    setError("");
    onChange(next);
  }
  async function paste() {
    try {
      const text = await navigator.clipboard.readText();
      if (text) change(text);
      else setError("The clipboard has no text");
    } catch {
      setError("The browser blocked the clipboard. Paste into the field instead.");
    }
  }
  async function open(file: File) {
    if (file.size > maxFileSize) return setError("That file is too big to open here");
    const text = await file.text();
    if (text.includes("\0")) setError("That file isn't text");
    else change(text);
  }

  return (
    <section
      aria-label={label}
      className={cn("flex min-h-0 min-w-0 flex-col overflow-hidden rounded-[14px] bg-neutral-100 text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100", className)}
    >
      <div className="flex h-10 shrink-0 items-center gap-3 pr-2 pl-5 whitespace-nowrap">
        <h2 className="shrink-0 text-[13px] font-medium">{label}</h2>
        <span role="status" className={cn("min-w-0 truncate text-xs tabular-nums", error ? "text-red-700 dark:text-red-300" : "text-neutral-600 dark:text-neutral-400")}>
          {error || (value && `${count(value.length, "char")} · ${count(value.split("\n").length, "line")}`)}
        </span>
        <span className="ml-auto flex shrink-0">
          {/* One element for both, so focus stays put when Clear turns into Paste. */}
          <button
            type="button"
            className={ghost}
            onClick={() => {
              if (!value) return void paste();
              change("");
              setCleared(value);
            }}
          >
            {value ? "Clear" : "Paste"}
          </button>
          {!value && cleared && (
            <button
              type="button"
              className={ghost}
              onClick={() => {
                change(cleared);
                field.current?.focus();
              }}
            >
              Undo
            </button>
          )}
        </span>
      </div>
      <textarea
        ref={field}
        aria-label={label}
        value={value}
        onChange={(e) => change(e.target.value)}
        wrap={wrap ? "soft" : "off"}
        spellCheck={false}
        autoCapitalize="off"
        autoComplete="off"
        onDragOver={(e) => {
          onDragOver?.(e);
          if (e.dataTransfer.types.includes("Files")) e.preventDefault();
        }}
        onDrop={(e) => {
          onDrop?.(e);
          const file = e.dataTransfer.files[0];
          if (!file) return;
          e.preventDefault();
          void open(file);
        }}
        className="min-h-0 w-full flex-1 resize-none bg-transparent px-5 pt-1 pb-3 font-mono text-[13px] leading-[22px] outline-none placeholder:text-neutral-600 dark:placeholder:text-neutral-400"
        {...props}
      />
    </section>
  );
}
