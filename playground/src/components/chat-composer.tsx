"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

const MAX_HEIGHT = 120;

export type ChatComposerProps = Omit<React.ComponentProps<"form">, "onSubmit"> & {
  /** Placeholder and accessible name, such as "Message #general". */
  placeholder: string;
  /** Receives the trimmed text. Return false when nothing was sent, so the draft stays in the box. */
  onSend: (text: string) => boolean | void;
  maxLength?: number;
  /** Ref to the textarea, for focusing it from elsewhere. */
  textareaRef?: React.Ref<HTMLTextAreaElement>;
};

/** A one-row message box that grows with the text up to 120px. Enter sends, Shift+Enter adds a line, and the send button turns blue once there is text. */
export function ChatComposer({ placeholder, onSend, maxLength, textareaRef, className, ...props }: ChatComposerProps) {
  const [draft, setDraft] = React.useState("");
  const box = React.useRef<HTMLTextAreaElement | null>(null);
  const ready = draft.trim().length > 0;

  // Grow with the text. Only allow scrolling past the cap: scrollHeight is rounded,
  // so one line can overflow by a fraction of a pixel and show a scrollbar.
  React.useLayoutEffect(() => {
    const input = box.current;
    if (!input) return;
    input.style.height = "auto";
    input.style.height = `${Math.min(input.scrollHeight, MAX_HEIGHT)}px`;
    input.style.overflowY = input.scrollHeight > MAX_HEIGHT ? "auto" : "hidden";
  }, [draft]);

  function submit() {
    const text = draft.trim();
    if (!text || onSend(text) === false) return;
    setDraft("");
  }

  return (
    <form className={className} onSubmit={(event) => { event.preventDefault(); submit(); }} {...props}>
      <div className={cn(
        "flex min-h-11 items-end gap-0.5 rounded-xl border border-neutral-200 bg-white px-1.5 py-1 focus-within:border-neutral-400",
        "dark:border-neutral-800 dark:bg-neutral-950 dark:focus-within:border-zinc-700",
      )}>
        <textarea
          ref={(node) => {
            box.current = node;
            if (typeof textareaRef === "function") textareaRef(node);
            else if (textareaRef) textareaRef.current = node;
          }}
          rows={1}
          placeholder={placeholder}
          aria-label={placeholder}
          maxLength={maxLength}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault();
              submit();
            }
          }}
          className={cn(
            "block h-9 max-h-[120px] w-full flex-1 resize-none overflow-y-hidden border-0 bg-transparent py-2 pr-1.5 pl-2 text-[14.5px] leading-[1.4] text-neutral-900 outline-0",
            "placeholder:text-neutral-400 dark:text-white dark:placeholder:text-zinc-500",
          )}
        />
        <button
          type="submit"
          aria-label="Send message"
          title="Send"
          className={cn(
            "grid size-[34px] flex-none place-items-center rounded-[11px] transition-[background,color,transform] duration-150 motion-safe:active:scale-96",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600",
            ready
              ? "bg-linear-to-b from-[#2965ec] to-[#5c89f8] text-white shadow-[0_2px_10px_#4b83fd33]"
              : "bg-neutral-100 text-neutral-400 dark:bg-zinc-900 dark:text-zinc-500",
          )}
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </button>
      </div>
    </form>
  );
}
