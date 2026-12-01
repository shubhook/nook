"use client";

import { useEffect, useRef } from "react";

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

export function HeatGrid({ weeks }: { weeks: readonly (readonly ContributionDay[])[] }) {
  const grid = useRef<HTMLDivElement>(null);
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
  return (
    <div className="flex min-w-0 justify-end overflow-hidden p-[3px]">
      <div ref={grid} role="img" aria-label={`Contributions over the last ${weeks.length} weeks`}
        className="grid flex-1 gap-[3px]" style={{ minWidth: weeks.length * 13 - 3, gridTemplateColumns: `repeat(${weeks.length}, minmax(10px, 1fr))` }}>
        {weeks.map((week, index) => week.map((day) => (
          <span key={day.date} data-week={index} title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
            className={`aspect-square rounded-[2px] hover:outline hover:outline-offset-1 ${colors[day.level]}`}
            style={{ gridColumn: index + 1, gridRow: new Date(day.date + "T00:00:00Z").getUTCDay() + 1 }} />
        )))}
      </div>
    </div>
  );
}
