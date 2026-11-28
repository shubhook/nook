// Nearest Tailwind palette colours to a hex value, by OKLab distance.
//   bun scripts/match-color.ts '#555555' '#e8e8e8'
//   bun scripts/match-color.ts --only=zinc,neutral,stone '#555555'
// Distances under ~0.02 are hard to tell apart; above ~0.05 is visible side by side.
import { readFileSync } from "node:fs";

const theme = readFileSync(Bun.resolveSync("tailwindcss/theme.css", import.meta.dir), "utf8");

type Lab = [number, number, number];

function fromOklch(l: number, c: number, h: number): Lab {
  const rad = (h * Math.PI) / 180;
  return [l, c * Math.cos(rad), c * Math.sin(rad)];
}

function fromHex(hex: string): Lab {
  const lin = (i: number) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  const [r, g, b] = [lin(1), lin(3), lin(5)];
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

const palette: [string, Lab][] = [
  ["white", fromHex("#ffffff")],
  ["black", fromHex("#000000")],
  ...[...theme.matchAll(/--color-([a-z]+-\d+):\s*oklch\(([\d.]+)%\s+([\d.]+)\s+([\d.]+|none)\)/g)].map(
    (m): [string, Lab] => [m[1], fromOklch(+m[2] / 100, +m[3], m[4] === "none" ? 0 : +m[4])],
  ),
];

const dist = (a: Lab, b: Lab) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

const args = process.argv.slice(2);
const only = args.find((a) => a.startsWith("--only="))?.slice(7).split(",");
const candidates = only
  ? palette.filter(([name]) => only.some((family) => name === family || name.startsWith(`${family}-`)))
  : palette;

for (const hex of args.filter((a) => a.startsWith("#"))) {
  const target = fromHex(hex.toLowerCase());
  const best = candidates
    .map(([name, lab]) => [name, dist(lab, target)] as const)
    .sort((a, b) => a[1] - b[1])
    .slice(0, 4);
  console.log(`${hex}  ${best.map(([n, d]) => `${n} ${d.toFixed(3)}`).join(", ")}`);
}
