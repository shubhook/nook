"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

import { LINES, SHAPES, SOLID, VERTEX, type EngravingShape } from "./engraving-shapes";

export type { EngravingShape };

export type EngravingProps = Omit<React.ComponentProps<"div">, "children"> & {
  shape: EngravingShape;
  /** Shown when the browser has no WebGL 2 with float textures. */
  fallback?: React.ReactNode;
};

/** How far apart the cut lines are, in CSS pixels. */
const PERIOD = 5.5;
const MORPH_MS = 420;
/** The resting angle in radians: seen from the upper right. */
const REST = [-0.5, 0.36] as const;

type Pose = { from: number; to: number; mixed: number; turn: readonly [number, number] };

/** Compiles the two passes. Returns null when the browser can't run them. */
function createEngraver(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl || !gl.getExtension("EXT_color_buffer_float")) return null;
  const program = (fragment: string) => {
    const p = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(p, shader);
    }
    gl.bindAttribLocation(p, 0, "p");
    gl.linkProgram(p);
    return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
  };
  const solid = program(SOLID);
  const lines = program(LINES);
  if (!solid || !lines) return null;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const target = gl.createFramebuffer();
  let textures: WebGLTexture[] = [];

  function resize(width: number, height: number) {
    canvas.width = width;
    canvas.height = height;
    for (const texture of textures) gl!.deleteTexture(texture);
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, target);
    textures = [0, 1].map((i) => {
      const texture = gl!.createTexture();
      gl!.activeTexture(gl!.TEXTURE0 + i);
      gl!.bindTexture(gl!.TEXTURE_2D, texture);
      gl!.texStorage2D(gl!.TEXTURE_2D, 1, gl!.RGBA32F, width, height);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.NEAREST);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, gl!.NEAREST);
      gl!.framebufferTexture2D(gl!.FRAMEBUFFER, gl!.COLOR_ATTACHMENT0 + i, gl!.TEXTURE_2D, texture, 0);
      return texture;
    });
    gl!.drawBuffers([gl!.COLOR_ATTACHMENT0, gl!.COLOR_ATTACHMENT1]);
    gl!.viewport(0, 0, width, height);
  }

  function draw({ from, to, mixed, turn }: Pose, dpr: number) {
    const { width, height } = canvas;
    const at = (p: WebGLProgram, name: string) => gl!.getUniformLocation(p, name);
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, target);
    gl!.useProgram(solid);
    gl!.uniform2f(at(solid!, "res"), width, height);
    gl!.uniform1i(at(solid!, "from"), from);
    gl!.uniform1i(at(solid!, "to"), to);
    gl!.uniform1f(at(solid!, "mixed"), mixed);
    gl!.uniform2f(at(solid!, "turn"), turn[0], turn[1]);
    gl!.uniform1f(at(solid!, "period"), (PERIOD * dpr * 2.84) / Math.min(width, height));
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
    gl!.useProgram(lines);
    gl!.uniform1i(at(lines!, "surface"), 0);
    gl!.uniform1i(at(lines!, "facing"), 1);
    gl!.uniform1f(at(lines!, "dpr"), dpr);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
  }

  return { resize, draw, free: () => gl.getExtension("WEBGL_lose_context")?.loseContext() };
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * A solid object drawn in engraved lines. It turns toward the pointer and reshapes when `shape`
 * changes. Nothing is drawn while it rests. Decorative, so it is hidden from screen readers.
 */
export function Engraving({ shape, fallback, className, ...props }: EngravingProps) {
  const [unsupported, setUnsupported] = React.useState(false);
  const host = React.useRef<HTMLDivElement>(null);
  const wanted = React.useRef(0);
  const wake = React.useRef(() => {});

  React.useEffect(() => {
    wanted.current = SHAPES.indexOf(shape);
    wake.current();
  }, [shape]);

  React.useEffect(() => {
    const el = host.current;
    if (!el) return;
    // A canvas keeps its first context, so each mount brings its own canvas.
    const canvas = document.createElement("canvas");
    canvas.className = "block size-full";
    el.append(canvas);
    const engraver = createEngraver(canvas);
    if (!engraver) {
      canvas.remove();
      setUnsupported(true);
      return;
    }
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let dpr = 1;
    let frame = 0;
    // Pixels per frame. Drops for good once a GPU turns out too slow for it.
    let budget = 2.6e6;
    let slow = 0;
    let last = 0;
    let turn: [number, number] = [...REST];
    let goal: [number, number] = [...REST];
    const pose = { from: wanted.current, to: wanted.current, mixed: 1 };
    let progress = 1;

    function tick(now: number) {
      const took = last ? now - last : 16;
      const dt = Math.min(48, took);
      last = now;
      slow = took > 34 ? slow + 1 : 0;
      if (slow > 4 && budget > 1e6) {
        budget = 7e5;
        last = 0;
        return fit();
      }
      if (reduced.matches) {
        progress = 1;
        pose.to = wanted.current;
        turn = [...REST];
      } else {
        if (progress < 1) progress = Math.min(1, progress + dt / MORPH_MS);
        if (progress === 1 && pose.to !== wanted.current) {
          pose.from = pose.to;
          pose.to = wanted.current;
          progress = 0;
        }
        const k = 1 - Math.exp(-dt / 110);
        turn = [turn[0] + (goal[0] - turn[0]) * k, turn[1] + (goal[1] - turn[1]) * k];
      }
      pose.mixed = ease(progress);
      engraver!.draw({ ...pose, turn }, dpr);
      const moving = !reduced.matches
        && (progress < 1 || pose.to !== wanted.current || Math.abs(goal[0] - turn[0]) + Math.abs(goal[1] - turn[1]) > 0.002);
      frame = moving ? requestAnimationFrame(tick) : 0;
      if (!moving) last = 0;
    }
    wake.current = () => { frame ||= requestAnimationFrame(tick); };
    function fit() {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      // Twice the size even on plain screens, so the browser smooths the lines as it scales them
      // down. Capped to keep each frame cheap.
      dpr = Math.min(2, Math.sqrt(budget / (width * height)));
      engraver!.resize(Math.round(width * dpr), Math.round(height * dpr));
      cancelAnimationFrame(frame);
      frame = 0;
      tick(performance.now());
    }
    const observer = new ResizeObserver(fit);
    observer.observe(canvas);
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reduced.matches) return;
      const r = canvas.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) / innerWidth;
      const y = (e.clientY - r.top - r.height / 2) / innerHeight;
      goal = [REST[0] + x * 0.7, REST[1] + y * 0.5];
      wake.current();
    };
    window.addEventListener("pointermove", onPointer);
    const onLost = () => setUnsupported(true);
    canvas.addEventListener("webglcontextlost", onLost);
    return () => {
      wake.current = () => {};
      window.removeEventListener("pointermove", onPointer);
      canvas.removeEventListener("webglcontextlost", onLost);
      observer.disconnect();
      cancelAnimationFrame(frame);
      engraver.free();
      canvas.remove();
    };
  }, [unsupported]);

  return (
    <div aria-hidden="true" className={cn("pointer-events-none", className)} {...props}>
      {unsupported ? (
        <span className="flex size-full items-center justify-center text-neutral-500 dark:text-neutral-400">{fallback}</span>
      ) : (
        // The shader draws light lines. Inverting them gives dark ink on a light page.
        <div ref={host} className="size-full invert dark:invert-0" />
      )}
    </div>
  );
}
