"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export type DropTargetProps = {
  /** Gets dropped, pasted and chosen files. Dropped and pasted files can be of any type, so check them. */
  onFiles: (files: File[]) => void;
  title: string;
  hint?: string;
  /** The file picker's `accept`, such as "image/*". */
  accept?: string;
  multiple?: boolean;
  /** Label of the button that opens the file picker. */
  buttonLabel?: string;
  /** Shown above the title while empty. Give it a height, or let it flex. */
  artwork?: React.ReactNode;
  /** Take files pasted anywhere on the page. Turn off when a page has more than one target. */
  paste?: boolean;
  /** The file input, so your own buttons can open it. */
  pickerRef?: React.RefObject<HTMLInputElement | null>;
  className?: string;
  /** The work itself. The target shows its empty state while there are no children. */
  children?: React.ReactNode;
};

/** A work area that takes files: dropped anywhere on it, pasted, or chosen. */
export function DropTarget({
  onFiles, title, hint, accept, multiple = false, buttonLabel = multiple ? "Choose files" : "Choose file",
  artwork, paste = true, pickerRef, className, children,
}: DropTargetProps) {
  const own = React.useRef<HTMLInputElement>(null);
  const picker = pickerRef ?? own;
  const [dragging, setDragging] = React.useState(false);

  function take(list: FileList | null | undefined) {
    const files = [...(list ?? [])];
    if (files.length) onFiles(multiple ? files : files.slice(0, 1));
  }

  const latest = React.useRef(take);
  React.useEffect(() => { latest.current = take; });
  React.useEffect(() => {
    if (!paste) return;
    const onPaste = (e: ClipboardEvent) => latest.current(e.clipboardData?.files);
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [paste]);

  return (
    <div
      className={cn("relative text-neutral-900 dark:text-neutral-100", className)}
      onDragOver={(e) => {
        if (!e.dataTransfer.types.includes("Files")) return;
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false);
      }}
      onDrop={(e) => {
        if (!e.dataTransfer.types.includes("Files")) return;
        e.preventDefault();
        setDragging(false);
        take(e.dataTransfer.files);
      }}
    >
      {children || (
        <div className="flex h-full flex-col items-center justify-center p-6 text-center">
          {artwork}
          <p className="mt-2 text-[22px] leading-7 font-medium tracking-[-0.02em]">{title}</p>
          {hint && <p className="mt-1 text-[13px] leading-5 text-neutral-600 dark:text-neutral-400">{hint}</p>}
          <button
            type="button"
            onClick={() => picker.current?.click()}
            className={cn(
              "mt-4 h-8 rounded-lg bg-neutral-900 px-3 text-[13px] font-medium text-white transition-[background-color,scale] duration-150 hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-white",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 motion-safe:active:scale-97 dark:focus-visible:outline-neutral-100",
            )}
          >
            {buttonLabel}
          </button>
        </div>
      )}
      {dragging && (
        <div className="pointer-events-none absolute inset-3 z-10 flex items-center justify-center rounded-[10px] border border-dashed border-neutral-900 bg-white/80 text-sm font-medium dark:border-neutral-100 dark:bg-black/70">
          Drop to add
        </div>
      )}
      <input
        ref={picker}
        type="file"
        accept={accept}
        multiple={multiple}
        hidden
        onChange={(e) => {
          take(e.target.files);
          // Lets the same file be chosen again.
          e.target.value = "";
        }}
      />
    </div>
  );
}
