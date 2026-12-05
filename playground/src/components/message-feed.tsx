"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export type Delivery = "sending" | "delivered" | "failed";

export type FeedMessage = {
  kind: "message";
  id: string;
  sender: string;
  /** ISO timestamp. */
  createdAt: string;
  /** Plain text. Rendered with line breaks kept. */
  text: string;
  /** Rich body (mentions, code). Replaces `text` when set. */
  body?: React.ReactNode;
  /** Avatar shown in the message header. Defaults to the sender's initials in a 22px circle. */
  avatar?: React.ReactNode;
  /** Only for messages this client sent and is tracking. */
  delivery?: Delivery;
};

export type FeedSystem = { kind: "system"; id: string; createdAt: string; body: React.ReactNode };

export type FeedItem = FeedMessage | FeedSystem;

export type MessageFeedProps = Omit<React.ComponentProps<"div">, "children" | "onScroll"> & {
  /** Oldest first. */
  items: readonly FeedItem[];
  /** Changing this (for example the channel id) jumps to the newest message. */
  scrollKey?: string;
  /** Shown instead of the list when there are no items. */
  empty?: React.ReactNode;
  /** More messages exist before the first item. Shows a button at the top and calls `onLoadOlder` near the top. */
  hasOlder?: boolean;
  loadingOlder?: boolean;
  onLoadOlder?: () => void;
  /** Locale for clock times and day labels. */
  locale?: string;
};

/** Messages from one sender within this window share one header. */
const GROUP_WINDOW_MS = 5 * 60_000;
/** How close to the top, in pixels, scrolling has to get before older messages load. */
const LOAD_OLDER_WITHIN_PX = 200;
/** How close to the bottom counts as "reading the newest message". */
const NEAR_BOTTOM_PX = 120;

const DELIVERY_LABEL: Record<Delivery, string> = { sending: "Sending", delivered: "Delivered", failed: "Not confirmed" };
const TONES = ["bg-[#b4552d]", "bg-[#2f8f5b]", "bg-[#8e44ad]"];

const startOfDay = (iso: string) => {
  const d = new Date(iso);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
};
const sameDay = (a: string, b: string) => startOfDay(a) === startOfDay(b);

function dayLabel(iso: string, locale?: string) {
  const days = Math.round((startOfDay(new Date().toISOString()) - startOfDay(iso)) / 86_400_000);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  return new Date(iso).toLocaleDateString(locale, { weekday: "long", month: "short", day: "numeric" });
}

function continuesPrevious(item: FeedItem, previous: FeedItem | undefined) {
  return (
    item.kind === "message" &&
    previous?.kind === "message" &&
    previous.sender === item.sender &&
    !item.delivery &&
    !previous.delivery &&
    sameDay(previous.createdAt, item.createdAt) &&
    Date.parse(item.createdAt) - Date.parse(previous.createdAt) < GROUP_WINDOW_MS
  );
}

function DefaultAvatar({ name }: { name: string }) {
  const parts = name.replace(/[_.-]/g, " ").trim().split(/\s+/).filter(Boolean);
  const letters = parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : (parts[0] ?? "?").slice(0, 2);
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) | 0;
  return (
    <span aria-hidden className={cn("grid size-[22px] flex-none place-items-center rounded-full text-[9.5px] font-semibold tracking-[0.02em] text-white", TONES[Math.abs(hash) % 3])}>
      {letters.toUpperCase()}
    </span>
  );
}

const Glyph = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" className="size-3 flex-none" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {children}
  </svg>
);

/**
 * A chat transcript. Groups consecutive messages from one sender, puts a divider between days,
 * marks delivery state on messages you sent, and keeps the scroll position sensible: it follows
 * new messages only while the reader is at the bottom, and holds still when older ones load above.
 * Give it a height; it scrolls itself.
 */
export function MessageFeed({ items, scrollKey, empty, hasOlder, loadingOlder, onLoadOlder, locale, className, ...props }: MessageFeedProps) {
  const feed = React.useRef<HTMLDivElement>(null);
  const nearBottom = React.useRef(true);
  const last = items[items.length - 1];
  const firstId = items[0]?.id;
  // Height and first row after the last render, to tell when rows were added above.
  const anchor = React.useRef<{ key?: string; firstId?: string; height: number }>({ height: 0 });

  React.useLayoutEffect(() => {
    const el = feed.current;
    if (el) el.scrollTop = el.scrollHeight;
    nearBottom.current = true;
  }, [scrollKey]);

  // Older messages went in above: keep the rows on screen where they were.
  React.useLayoutEffect(() => {
    const el = feed.current;
    if (!el) return;
    const previous = anchor.current;
    if (previous.key === scrollKey && previous.firstId !== undefined && previous.firstId !== firstId && !nearBottom.current) {
      el.scrollTop += el.scrollHeight - previous.height;
    }
    anchor.current = { key: scrollKey, firstId, height: el.scrollHeight };
  });

  // Follow new messages only if the reader is already at the bottom, or the newest one is theirs.
  React.useEffect(() => {
    const el = feed.current;
    if (!el || !last) return;
    const mine = last.kind === "message" && last.delivery === "sending";
    if (nearBottom.current || mine) {
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({ top: el.scrollHeight, behavior: smooth ? "smooth" : "auto" });
    }
  }, [last?.id, items.length]);

  const dim = "text-neutral-400 dark:text-zinc-500";

  return (
    <div
      ref={feed}
      className={cn("overflow-y-auto", className)}
      onScroll={(event) => {
        const el = event.currentTarget;
        nearBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < NEAR_BOTTOM_PX;
        if (hasOlder && !loadingOlder && el.scrollTop < LOAD_OLDER_WITHIN_PX) onLoadOlder?.();
      }}
      {...props}
    >
      {items.length === 0 && empty ? (
        empty
      ) : (
        <div className="mx-auto max-w-[820px] px-6">
          {hasOlder && onLoadOlder && (
            <button type="button" disabled={loadingOlder} onClick={onLoadOlder}
              className={cn("mx-auto mt-2 block font-mono text-[11px] tracking-[0.06em] uppercase underline underline-offset-3 disabled:no-underline", dim)}>
              {loadingOlder ? "Loading older messages…" : "Load older messages"}
            </button>
          )}
          {items.map((item, index) => {
            const previous = items[index - 1];
            const newDay = !previous || !sameDay(previous.createdAt, item.createdAt);
            return (
              <React.Fragment key={item.id}>
                {newDay && (
                  <div className={cn(
                    "mt-[22px] mb-2.5 flex items-center gap-3 font-mono text-[11px] tracking-[0.06em] uppercase",
                    "before:h-px before:flex-1 before:bg-neutral-200 after:h-px after:flex-1 after:bg-neutral-200 dark:before:bg-zinc-900 dark:after:bg-zinc-900",
                    dim,
                  )}>
                    {dayLabel(item.createdAt, locale)}
                  </div>
                )}
                {item.kind === "system" ? (
                  <div className={cn("flex items-center gap-2 py-1.5 text-[12.5px] [&_b]:font-medium [&_b]:text-neutral-900 dark:[&_b]:text-white", dim)}>
                    <Glyph><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3" /></Glyph>
                    <span>{item.body}</span>
                  </div>
                ) : (
                  <MessageRow item={item} grouped={continuesPrevious(item, previous)} locale={locale} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      )}
    </div>
  );
}

function MessageRow({ item, grouped, locale }: { item: FeedMessage; grouped: boolean; locale?: string }) {
  const time = new Date(item.createdAt).toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" });
  return (
    <div className={cn("relative -mx-2.5 rounded-xl px-2.5 py-2 hover:bg-neutral-100/70 dark:hover:bg-white/[0.025]", grouped && "pt-0.5")}>
      {!grouped && (
        <div className="mb-0.5 flex items-center gap-2">
          {item.avatar ?? <DefaultAvatar name={item.sender} />}
          <span className="text-sm font-semibold text-neutral-900 dark:text-white">{item.sender}</span>
          <time dateTime={item.createdAt} className="text-[11.5px] text-neutral-400 dark:text-zinc-500">{time}</time>
          {item.delivery && (
            <span className={cn(
              "ml-0.5 inline-flex items-center gap-1 text-[11px]",
              item.delivery === "sending" ? "text-amber-600 dark:text-[#e0a028]" : item.delivery === "failed" ? "text-red-600 dark:text-[#e5484d]" : "text-neutral-400 dark:text-zinc-500",
            )}>
              <Glyph>{item.delivery === "delivered" ? <path d="M20 6 9 17l-5-5" /> : <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>}</Glyph>
              {DELIVERY_LABEL[item.delivery]}
            </span>
          )}
        </div>
      )}
      <div className={cn(
        "pl-[30px] text-[14.5px] leading-[1.6] [overflow-wrap:anywhere] whitespace-pre-wrap text-neutral-700 dark:text-zinc-200",
        item.delivery === "sending" && "opacity-55",
      )}>
        {item.body ?? <p>{item.text}</p>}
      </div>
    </div>
  );
}
