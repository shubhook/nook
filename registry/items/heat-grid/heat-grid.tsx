"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

export type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

const colors = [
  "bg-current/7",
  "bg-[#2ea043]/45 dark:bg-[#39d353]/45",
  "bg-[#2ea043]/65 dark:bg-[#39d353]/65",
  "bg-[#2ea043]/85 dark:bg-[#39d353]/85",
  "bg-[#2ea043] dark:bg-[#39d353]",
];

export function HeatGrid({ weeks, onDayChange }: {
  weeks: readonly (readonly ContributionDay[])[];
  /** Opt into a scrollable calendar with pointer, touch and keyboard inspection. */
  onDayChange?: (day: ContributionDay | null) => void;
}) {
  const grid = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string>();
  useEffect(() => {
    const element = grid.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      for (const cell of element.querySelectorAll<HTMLElement>("[data-week]")) {
        cell.animate([{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "scale(1)" }], {
          duration: 300, delay: (weeks.length - 1 - Number(cell.dataset.week)) * 8, fill: "backwards",
        });
      }
    }, { threshold: 0.3 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [weeks]);

  if (!weeks.length) return null;

  function inspect(day: ContributionDay | null) {
    setActive(day?.date);
    onDayChange?.(day);
  }

  function inspectWithKeys(event: KeyboardEvent) {
    const days = weeks.flat();
    if (!days.length) return;
    const current = days.findIndex((day) => day.date === active);
    const steps = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };
    let next: number;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = days.length - 1;
    else if (Object.hasOwn(steps, event.key)) {
      const step = steps[event.key as keyof typeof steps];
      next = Math.max(0, Math.min(days.length - 1, current < 0 ? 0 : current + step));
    } else return;

    event.preventDefault();
    inspect(days[next]);
    grid.current?.querySelector(`[data-date="${days[next].date}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  return (
    <div
      className={onDayChange ? "min-w-0 overflow-x-auto rounded-sm p-[3px] focus-visible:outline-2 focus-visible:outline-offset-4" : "flex min-w-0 justify-end overflow-hidden p-[3px]"}
      role={onDayChange ? "group" : undefined}
      tabIndex={onDayChange ? 0 : undefined}
      aria-label={onDayChange ? "Daily contributions. Use the arrow keys to explore." : undefined}
      onKeyDown={onDayChange ? inspectWithKeys : undefined}
      onBlur={onDayChange ? () => inspect(null) : undefined}
      onPointerLeave={onDayChange ? (event) => { if (event.pointerType === "mouse") inspect(null); } : undefined}
    >
      <div ref={grid} role={onDayChange ? undefined : "img"} aria-label={onDayChange ? undefined : `Contributions over the last ${weeks.length} weeks`}
        className="grid flex-1 gap-[3px]" style={{ minWidth: weeks.length * 13 - 3, gridTemplateColumns: `repeat(${weeks.length}, minmax(10px, 1fr))` }}>
        {weeks.map((week, index) => week.map((day) => (
          <span key={day.date} data-week={index} data-date={onDayChange ? day.date : undefined}
            title={onDayChange ? undefined : `${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
            className={`aspect-square rounded-[2px] hover:outline hover:outline-offset-1 ${colors[day.level]} ${onDayChange && active === day.date ? "outline outline-offset-1" : ""}`}
            onPointerEnter={onDayChange ? (event) => { if (event.pointerType === "mouse") inspect(day); } : undefined}
            onClick={onDayChange ? () => inspect(day) : undefined}
            style={{ gridColumn: index + 1, gridRow: new Date(day.date + "T00:00:00Z").getUTCDay() + 1 }} />
        )))}
      </div>
    </div>
  );
}
