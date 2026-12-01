"use client";

import { useEffect, useRef } from "react";

export type GridTile = {
  href: string;
  image: string;
  title: string;
  label: string;
  note?: string;
};

export function OffTheGridTiles({ tiles }: { tiles: readonly GridTile[] }) {
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!grid.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) continue;
        const index = Array.from(grid.current?.children ?? []).indexOf(entry.target);
        entry.target.animate([
          { opacity: 0, transform: `translateX(${index === 0 ? -48 : 48}px)` },
          { opacity: 1, transform: "translateX(0)" },
        ], { duration: 400, delay: index * 90, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" });
      }
    }, { threshold: 0.25 });
    for (const tile of grid.current.children) observer.observe(tile);
    return () => observer.disconnect();
  }, [tiles]);

  if (!tiles.length) return null;
  return (
    <div ref={grid} className="grid grid-cols-2 gap-3 overflow-x-clip min-[481px]:grid-cols-[3fr_1fr]">
      {tiles.map((tile, index) => (
        <a key={tile.href} href={tile.href}
          className={`group relative isolate flex items-end overflow-hidden rounded-lg border border-neutral-200 bg-neutral-900 text-white focus-visible:outline-2 focus-visible:-outline-offset-4 dark:border-neutral-700 ${index === 0 ? "col-span-full min-h-[200px] min-[481px]:row-span-2 min-[481px]:not-only:col-span-1" : "aspect-2/3"}`}>
          <img src={tile.image} alt="" className="absolute inset-0 -z-10 size-full object-cover motion-safe:transition-transform motion-safe:group-hover:scale-[1.03]" />
          <span className="flex w-full flex-col bg-linear-to-t from-black/85 via-black/60 to-transparent px-3 pt-8 pb-3">
            <span className="font-mono text-xs lowercase">{tile.label}</span>
            <strong>{tile.title}</strong>
            {tile.note && <span className="text-xs">{tile.note}</span>}
          </span>
        </a>
      ))}
    </div>
  );
}
