"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

export type ColorFieldProps = Omit<React.ComponentProps<"input">, "value" | "onChange" | "type"> & {
  /** Any CSS colour. The picker writes hex. */
  value: string;
  onChange: (value: string) => void;
  /** Adds an opacity strip to the picker. */
  alpha?: boolean;
};

/** Channels and alpha, each 0..1. */
type Rgba = { r: number; g: number; b: number; a: number };

const clamp = (n: number) => Math.min(1, Math.max(0, n));

const checker =
  "bg-[repeating-conic-gradient(#d4d4d4_0%_25%,#fff_0%_50%)] bg-size-[16px_16px] dark:bg-[repeating-conic-gradient(#1c1c1c_0%_25%,#0e0e0e_0%_50%)]";
const ring = "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-neutral-100";

function toHex({ r, g, b, a }: Rgba) {
  const channels = a < 1 ? [r, g, b, a] : [r, g, b];
  return "#" + channels.map((n) => Math.round(clamp(n) * 255).toString(16).padStart(2, "0")).join("");
}

/** Reads hex directly, and any other CSS colour by painting one pixel with it. Browser only. */
function parse(value: string): Rgba | null {
  if (!CSS.supports("color", value)) return null;
  let hex = /^#([0-9a-f]+)$/i.exec(value.trim())?.[1];
  if (hex) {
    if (hex.length < 6) hex = [...hex].map((c) => c + c).join("");
    const at = (i: number) => parseInt(hex!.slice(i, i + 2) || "ff", 16) / 255;
    return { r: at(0), g: at(2), b: at(4), a: at(6) };
  }
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.fillStyle = value;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
  return { r: r / 255, g: g / 255, b: b / 255, a: a / 255 };
}

function toHsv({ r, g, b }: Rgba) {
  const v = Math.max(r, g, b);
  const d = v - Math.min(r, g, b);
  const h = d === 0 ? 0 : v === r ? ((g - b) / d + 6) % 6 : v === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: h * 60, s: v === 0 ? 0 : d / v, v };
}

function fromHsv(h: number, s: number, v: number, a: number): Rgba {
  const f = (n: number) => {
    const k = (n + h / 60) % 6;
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
  };
  return { r: f(5), g: f(3), b: f(1), a };
}

const never = () => () => {};

/**
 * A colour text field with a swatch. The swatch opens a picker under the field: a saturation and
 * brightness area, a hue strip and an opacity strip.
 */
export function ColorField({ value, onChange, alpha = true, className, ...props }: ColorFieldProps) {
  const [open, setOpen] = React.useState(false);
  // The server can't check a colour, so it assumes the value is fine.
  const valid = React.useSyncExternalStore(never, () => CSS.supports("color", value), () => true);
  const color = open ? parse(value) : null;
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex h-8 items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-100 pr-3 pl-[3px] focus-within:border-neutral-500 hover:not-focus-within:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900 dark:focus-within:border-neutral-400 dark:hover:not-focus-within:border-neutral-700">
        <button
          type="button"
          aria-label={open ? "Close colour picker" : "Open colour picker"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className={cn("size-6 shrink-0 overflow-hidden rounded-md border border-black/15 motion-safe:active:scale-97 dark:border-white/15", checker, ring)}
        >
          <span className="block size-full" style={{ backgroundColor: valid ? value : "transparent" }} />
        </button>
        <input
          type="text"
          spellCheck={false}
          autoComplete="off"
          aria-invalid={!valid}
          {...props}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={cn("h-full min-w-0 flex-1 bg-transparent font-mono text-[13px] outline-none", valid ? "text-neutral-900 dark:text-neutral-100" : "text-red-700 dark:text-red-300")}
        />
      </div>
      {color && (
        <div className="grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-240 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none starting:grid-rows-[0fr] starting:opacity-0">
          <div className="min-h-0 overflow-hidden">
            <Picker color={color} alpha={alpha} onChange={(c) => onChange(toHex(c))} />
          </div>
        </div>
      )}
    </div>
  );
}

function Picker({ color, alpha, onChange }: { color: Rgba; alpha: boolean; onChange: (color: Rgba) => void }) {
  const hsv = toHsv(color);
  // Grey has no hue, so the last one is kept here. Otherwise the area would jump back to red.
  const [kept, setKept] = React.useState(hsv.h);
  const h = hsv.s > 0.001 && hsv.v > 0.001 ? hsv.h : kept;
  const { s, v } = hsv;
  const { a } = color;
  const opaque = toHex({ ...color, a: 1 });

  function setHue(next: number) {
    setKept(next);
    onChange(fromHsv(next, s, v, a));
  }
  const setAlpha = (next: number) => onChange({ ...color, a: Math.round(clamp(next) * 100) / 100 });

  return (
    // The padding leaves room for focus rings and for handles at the edges.
    <div className="flex flex-col gap-2 p-2">
      <Drag
        label="Saturation and brightness"
        now={Math.round(s * 100)}
        text={`saturation ${Math.round(s * 100)}%, brightness ${Math.round(v * 100)}%`}
        onMove={(x, y) => {
          setKept(h);
          onChange(fromHsv(h, x, 1 - y, a));
        }}
        onStep={(dx, dy) => {
          setKept(h);
          onChange(fromHsv(h, clamp(s + dx), clamp(v + dy), a));
        }}
        className="h-36 cursor-crosshair rounded-lg"
        style={{ background: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, hsl(${h} 100% 50%))` }}
        handle={{ left: `${s * 100}%`, top: `${(1 - v) * 100}%`, background: opaque }}
      />
      <Drag
        label="Hue"
        now={Math.round(h)}
        max={360}
        text={`${Math.round(h)}°`}
        // 360 is red again and would send the handle back to the start.
        onMove={(x) => setHue(Math.min(359.9, x * 360))}
        onStep={(dx) => setHue((h + dx * 360 + 360) % 360)}
        className="h-4 cursor-ew-resize rounded-full"
        style={{ background: "linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)" }}
        handle={{ left: `${h / 3.6}%`, top: "50%" }}
      />
      {alpha && (
        <Drag
          label="Opacity"
          now={Math.round(a * 100)}
          text={`${Math.round(a * 100)}%`}
          onMove={setAlpha}
          onStep={(dx) => setAlpha(a + dx)}
          className={cn("h-4 cursor-ew-resize rounded-full", checker)}
          handle={{ left: `${a * 100}%`, top: "50%" }}
        >
          <span className="absolute inset-0 rounded-full" style={{ background: `linear-gradient(to right, transparent, ${opaque})` }} />
        </Drag>
      )}
    </div>
  );
}

type DragProps = Omit<React.ComponentProps<"div">, "onChange"> & {
  label: string;
  now: number;
  max?: number;
  text: string;
  /** Pointer position on the element, each 0..1. */
  onMove: (x: number, y: number) => void;
  /** Arrow keys: 0.01, or 0.1 with Shift. Up is positive. */
  onStep: (dx: number, dy: number) => void;
  handle: React.CSSProperties;
};

/** An area with a round handle that follows the pointer and the arrow keys. */
function Drag({ label, now, max = 100, text, onMove, onStep, handle, className, children, ...props }: DragProps) {
  function move(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    onMove(clamp((e.clientX - r.left) / r.width), clamp((e.clientY - r.top) / r.height));
  }
  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={now}
      aria-valuetext={text}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        move(e);
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) move(e);
      }}
      onKeyDown={(e) => {
        const step = e.shiftKey ? 0.1 : 0.01;
        const by = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] }[e.key];
        if (!by) return;
        e.preventDefault();
        onStep(by[0], by[1]);
      }}
      className={cn("relative touch-none", ring, className)}
      {...props}
    >
      {children}
      <span
        className="pointer-events-none absolute size-4 -translate-1/2 rounded-full border-2 border-white shadow-[0_0_0_1px_rgb(0_0_0/0.3)]"
        style={handle}
      />
    </div>
  );
}
