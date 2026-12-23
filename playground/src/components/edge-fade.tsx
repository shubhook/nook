"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/** Width of the fade in px, reached once that much content is hidden past an edge. */
const FADE = 24;

/**
 * A row that scrolls sideways and fades out at an edge only while there is more content past it.
 * The fade is a mask on the row, so it works on any background.
 */
export function EdgeFade({ className, children, ...props }: React.ComponentProps<"div">) {
  const scroller = React.useRef<HTMLDivElement>(null);

  React.useLayoutEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const update = () => {
      const hidden = el.scrollWidth - el.clientWidth;
      // In right-to-left text, scrollLeft runs from 0 down to -hidden.
      const left = getComputedStyle(el).direction === "rtl" ? hidden + el.scrollLeft : el.scrollLeft;
      el.style.setProperty("--fade-left", `${Math.max(0, Math.min(FADE, left))}px`);
      el.style.setProperty("--fade-right", `${Math.max(0, Math.min(FADE, hidden - left))}px`);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    return () => {
      el.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={scroller}
      className={cn(
        "overflow-x-auto [scrollbar-width:none]",
        "mask-[linear-gradient(to_right,transparent,#000_var(--fade-left,0px),#000_calc(100%-var(--fade-right,0px)),transparent)]",
        className,
      )}
      {...props}
    >
      <div className="w-max min-w-full">{children}</div>
    </div>
  );
}
