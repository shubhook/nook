"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

const tones = ["bg-[#3b5bdb]", "bg-[#b4552d]", "bg-[#2f8f5b]", "bg-[#8e44ad]", "bg-[#3d3d42]"] as const;

/** Two-letter initials: "maya" gives "MA", "ravi kumar" gives "RK". */
export function initials(name: string) {
  const parts = name.replace(/[_.-]/g, " ").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/** A stable tone (2 to 4) for a name. Tone 1 is kept for "you", tone 5 for neutral or system users. */
export function toneFor(name: string) {
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) | 0;
  return (Math.abs(hash) % 3) + 2;
}

export type InitialsAvatarProps = Omit<React.ComponentProps<"span">, "children"> & {
  name: string;
  /** Profile picture. Initials show while it is missing or if it fails to load. */
  src?: string;
  /** 1 blue, 2 rust, 3 green, 4 purple, 5 graphite. Defaults to a tone picked from the name. */
  tone?: 1 | 2 | 3 | 4 | 5;
  /** "md" is a 32px rounded square, "sm" a 22px circle for use beside a name. */
  size?: "md" | "sm";
};

/** A coloured tile with someone's initials, replaced by their photo when one loads. Decorative: put the name in text next to it. */
export function InitialsAvatar({ name, src, tone, size = "md", className, ...props }: InitialsAvatarProps) {
  const [failed, setFailed] = React.useState<string>();
  const showImage = src && failed !== src;
  return (
    <span
      aria-hidden
      className={cn(
        "grid flex-none place-items-center font-semibold text-white select-none",
        size === "sm" ? "size-[22px] rounded-full text-[9.5px] tracking-[0.02em]" : "size-8 rounded-[10px] text-xs",
        tones[(tone ?? toneFor(name)) - 1],
        className,
      )}
      {...props}
    >
      {showImage ? (
        <img src={src} alt="" loading="lazy" decoding="async" onError={() => setFailed(src)} className="size-full rounded-[inherit] object-cover" />
      ) : (
        initials(name)
      )}
    </span>
  );
}
