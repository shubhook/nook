"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export type PanelSection = {
  id: string;
  title: string;
  /** The tab this section sits under. The panel shows tabs once its sections name more than one. */
  tab?: string;
  /** Goes at the end of the section's heading, such as an add button. */
  action?: React.ReactNode;
  content: React.ReactNode;
};

export type SettingsPanelProps = Omit<React.ComponentProps<"aside">, "children"> & {
  /** Accessible name for the panel. */
  label: string;
  sections: readonly PanelSection[];
  /** Adds a header with a close button, for panels that open over or under the work. */
  onClose?: () => void;
};

/** Settings beside the work area: titled sections, split into tabs when they name more than one. */
export function SettingsPanel({ label, sections, onClose, className, ...props }: SettingsPanelProps) {
  const panelId = React.useId();
  const tablist = React.useRef<HTMLDivElement>(null);
  const tabs = [...new Set(sections.flatMap((s) => s.tab ?? []))];
  const tabbed = tabs.length > 1;
  const [picked, setPicked] = React.useState("");
  const index = Math.max(0, tabs.indexOf(picked));
  // 0 until a tab is picked, so nothing slides on the first render.
  const [direction, setDirection] = React.useState(0);
  const visible = tabbed ? sections.filter((s) => (s.tab ?? tabs[0]) === tabs[index]) : sections;

  function go(to: number) {
    if (to === index) return;
    setDirection(to > index ? 1 : -1);
    setPicked(tabs[to]);
  }
  function onKeyDown(e: React.KeyboardEvent) {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const to = (index + step + tabs.length) % tabs.length;
    go(to);
    (tablist.current?.querySelectorAll("button")[to])?.focus();
  }

  return (
    <aside
      aria-label={label}
      className={cn("flex min-h-0 flex-col overflow-hidden rounded-[14px] bg-neutral-50 text-neutral-900 inset-ring inset-ring-neutral-200 dark:bg-neutral-950 dark:text-neutral-100 dark:inset-ring-neutral-800", className)}
      {...props}
    >
      {onClose && (
        <div className="flex h-10 shrink-0 items-center justify-between pr-2 pl-4">
          <h2 className="text-sm font-semibold">{label}</h2>
          <button
            type="button"
            aria-label={`Close ${label}`}
            onClick={onClose}
            className="flex size-8 items-center justify-center rounded-lg text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100 dark:focus-visible:outline-neutral-100"
          >
            {/* Phosphor Icons (MIT), regular weight. */}
            <svg width="16" height="16" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
              <path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z" />
            </svg>
          </button>
        </div>
      )}
      {tabbed && (
        <div
          ref={tablist}
          role="tablist"
          aria-label={label}
          onKeyDown={onKeyDown}
          className={cn("relative mx-4 flex h-8 shrink-0 rounded-lg border border-neutral-200 bg-neutral-100 p-px dark:border-neutral-800 dark:bg-neutral-900", !onClose && "mt-4")}
        >
          <span
            aria-hidden="true"
            className="absolute inset-y-px left-px rounded-md bg-white shadow-sm transition-transform duration-280 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none dark:bg-neutral-700 dark:shadow-none"
            style={{ width: `calc((100% - 2px) / ${tabs.length})`, transform: `translateX(${index * 100}%)` }}
          />
          {tabs.map((tab, i) => (
            <button
              key={tab}
              type="button"
              role="tab"
              id={`${panelId}-${i}`}
              aria-selected={i === index}
              aria-controls={panelId}
              tabIndex={i === index ? 0 : -1}
              onClick={() => go(i)}
              className={cn(
                "relative min-w-0 flex-1 truncate rounded-md px-2 text-[13px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100",
                i === index ? "text-neutral-900 dark:text-neutral-100" : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100",
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      )}
      <div
        id={panelId}
        role={tabbed ? "tabpanel" : undefined}
        aria-labelledby={tabbed ? `${panelId}-${index}` : undefined}
        className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto"
      >
        {/* The key remounts the content, so a new tab slides in from the side it was picked on. */}
        <div
          key={tabbed ? tabs[index] : undefined}
          className={cn(
            "flex flex-col pb-4 transition-[opacity,translate] duration-240 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none",
            direction === 1 && "starting:translate-x-4 starting:opacity-0",
            direction === -1 && "starting:-translate-x-4 starting:opacity-0",
          )}
        >
          {visible.map((section) => (
            <section key={section.id} aria-label={section.title} className="px-4 pt-4">
              <h3 className="flex h-7 items-center justify-between text-[13px] font-medium">
                {section.title}
                {section.action}
              </h3>
              <div className="flex flex-col gap-2 pt-1">{section.content}</div>
            </section>
          ))}
        </div>
      </div>
    </aside>
  );
}
