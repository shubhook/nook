// Screenshots every playground component in light, system dark and class dark, then checks them.
//
//   bun run --cwd playground screenshots        writes to playground/.screenshots (gitignored)
//
// Checks, any of which fails the run:
//   - luminance: in light mode each capture is mostly light, in both dark modes mostly dark.
//     This is the check that catches a light fade or card left behind on a dark page.
//   - parity: class dark (class-dark.html + .dark) renders the same pixels as system dark.
//   - original: quote-card and reading-progress are diffed against sleek-portfolio's original CSS
//     (scripts/originals/*.css) at the same size and position.
import { readFileSync } from "node:fs";
import { mkdir, rm } from "node:fs/promises";
import { join } from "node:path";

import { chromium, type Browser, type Page } from "playwright";

const ROOT = join(import.meta.dir, "..");
const OUT = join(ROOT, ".screenshots");
const PORT = 5199;
const BASE = `http://localhost:${PORT}`;
const VW = 800;
const VH = 600;
const BAND = { x: 0, y: VH - 150, width: VW, height: 150 };
const SCROLLS = [0, 0.5, 1];
// Playground sections captured as-is (by id) in every mode.
const EXAMPLES = [
  "section-label", "off-the-grid-tiles", "heat-grid",
  "post-row", "pull-request-row", "work-row", "tech-stack", "avatars", "theme-toggle",
  "copy-field", "chat", "etch-controls", "value-rows",
  "engraving", "tool-index", "text-pane", "drop-target", "export-menu", "color-field", "select-menu",
  "settings-panel", "swatch-list", "history-dialog", "edge-fade", "bounce-scroll", "site-footer",
];
// theme-toggle reads the .dark class, so system dark shows the light-mode icon. Not comparable.
const NO_PARITY = new Set(["theme-toggle"]);
// Photo tiles are dark in every mode by design.
const NO_LUMINANCE = new Set(["off-the-grid-tiles"]);

type Mode = { name: "light" | "dark-system" | "dark-class"; path: string; scheme: "light" | "dark"; dark: boolean };
const MODES: Mode[] = [
  { name: "light", path: "/fixtures.html", scheme: "light", dark: false },
  { name: "dark-system", path: "/fixtures.html", scheme: "dark", dark: true },
  // System scheme stays light so only the class can turn dark mode on.
  { name: "dark-class", path: "/class-dark.html", scheme: "light", dark: true },
];

const original = (name: string) => readFileSync(join(import.meta.dir, "originals", `${name}.css`), "utf8");

// sleek-portfolio's own variable values, so the quote-card diff includes the colour mapping.
const QUOTE_VARS = {
  light: { paper: "#ffffff", line: "#e8e8e8", faint: "#a3a3a6", summary: "#555555" },
  dark: { paper: "#161616", line: "#2a2a2a", faint: "#6c6c6e", summary: "#a9a9ab" },
};
// reading-progress deliberately changed palette (the fade must match the host page), so its
// original gets the port's colours and the diff measures shape: fade, blur, mask, pill.
const READING_VARS = {
  light: { bg: "#ffffff", paper: "#ffffff", line: "#e5e5e5", ink: "#171717", muted: "#737373" },
  dark: { bg: "#0a0a0a", paper: "#171717", line: "#262626", ink: "#f5f5f5", muted: "#a3a3a3" },
};

const cssVars = (vars: Record<string, string>) =>
  `:root{${Object.entries(vars).map(([k, v]) => `--${k}:${v}`).join(";")}}`;

type Stats = { width: number; height: number; luminance: number };
type Diff = { max: number; mean: number; pctOver8: number } | { sizeMismatch: string };

const results: string[] = [];
const failures: string[] = [];
const report = (line: string, ok = true) => {
  results.push(`${ok ? "ok  " : "FAIL"} ${line}`);
  if (!ok) failures.push(line);
};

// Image maths runs in its own blank page so it never touches the page under test.
async function analyser(browser: Browser) {
  const page = await (await browser.newContext()).newPage();
  const url = (png: Buffer) => `data:image/png;base64,${png.toString("base64")}`;
  return {
    stats: (png: Buffer): Promise<Stats> =>
      page.evaluate(async (src) => {
        const img = new Image();
        img.src = src;
        await img.decode();
        const c = new OffscreenCanvas(img.width, img.height).getContext("2d")!;
        c.drawImage(img, 0, 0);
        const d = c.getImageData(0, 0, img.width, img.height).data;
        let sum = 0;
        for (let i = 0; i < d.length; i += 4) sum += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
        return { width: img.width, height: img.height, luminance: +(sum / (d.length / 4)).toFixed(3) };
      }, url(png)),
    diff: (a: Buffer, b: Buffer): Promise<Diff> =>
      page.evaluate(
        async ([a, b]) => {
          const load = async (src: string) => {
            const img = new Image();
            img.src = src;
            await img.decode();
            const c = new OffscreenCanvas(img.width, img.height).getContext("2d")!;
            c.drawImage(img, 0, 0);
            return { w: img.width, h: img.height, d: c.getImageData(0, 0, img.width, img.height).data };
          };
          const [x, y] = await Promise.all([load(a), load(b)]);
          if (x.w !== y.w || x.h !== y.h) return { sizeMismatch: `${x.w}x${x.h} vs ${y.w}x${y.h}` };
          let max = 0;
          let sum = 0;
          let over = 0;
          for (let i = 0; i < x.d.length; i += 4) {
            const d = Math.max(
              Math.abs(x.d[i] - y.d[i]),
              Math.abs(x.d[i + 1] - y.d[i + 1]),
              Math.abs(x.d[i + 2] - y.d[i + 2]),
            );
            max = Math.max(max, d);
            sum += d;
            if (d > 8) over++;
          }
          const n = x.d.length / 4;
          return { max, mean: +(sum / n).toFixed(2), pctOver8: +((100 * over) / n).toFixed(2) };
        },
        [url(a), url(b)] as const,
      ),
  };
}

async function open(browser: Browser, mode: Mode) {
  const ctx = await browser.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: 2, colorScheme: mode.scheme });
  const page = await ctx.newPage();
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto(BASE + mode.path);
  await page.waitForSelector(".article");
  if (mode.name === "dark-class") await page.evaluate(() => document.documentElement.classList.add("dark"));
  await page.waitForTimeout(100);
  return { page, close: () => ctx.close(), errors };
}

async function scrollArticle(page: Page, fraction: number) {
  await page.evaluate((f) => {
    const a = document.querySelector<HTMLElement>(".article")!;
    const top = a.getBoundingClientRect().top + scrollY;
    window.scrollTo(0, Math.round(f === 0 ? top + 1 : top + (a.offsetHeight - innerHeight) * f));
  }, fraction);
  await page.waitForTimeout(350); // 200ms transitions plus a frame
}

const file = (mode: Mode, name: string) => join(OUT, `${mode.name}-${name}.png`);

async function main() {
  await rm(OUT, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });

  const server = Bun.spawn(["bunx", "vite", "--port", String(PORT), "--strictPort"], {
    cwd: ROOT,
    stdout: "ignore",
    stderr: "pipe",
  });
  const browser = await chromium.launch();
  try {
    for (let i = 0; i < 100 && !(await fetch(BASE).then((r) => r.ok, () => false)); i++) await Bun.sleep(100);
    const tools = await analyser(browser);
    const captures: Record<string, Buffer> = {};

    const checkLuminance = async (mode: Mode, name: string, png: Buffer) => {
      const { luminance } = await tools.stats(png);
      const ok = mode.dark ? luminance < 0.3 : luminance > 0.7;
      report(`${mode.name} ${name}: luminance ${luminance} (want ${mode.dark ? "< 0.3" : "> 0.7"})`, ok);
    };

    const compareOriginal = async (label: string, port: Buffer, orig: Buffer) => {
      const d = await tools.diff(port, orig);
      const ok = !("sizeMismatch" in d) && d.mean <= 2 && d.pctOver8 <= 3;
      report(`${label} vs original: ${JSON.stringify(d)}`, ok);
    };

    for (const mode of MODES) {
      const { page, close, errors } = await open(browser, mode);
      const vars = mode.dark ? "dark" : "light";

      const pills = await page.locator("#pills").screenshot({ path: file(mode, "pills") });
      for (const tone of ["success", "warning", "neutral"]) {
        await page.locator(`[data-tone="${tone}"]`).first().screenshot({ path: file(mode, `pill-${tone}`) });
      }
      await checkLuminance(mode, "pills", pills);
      captures[`${mode.name}/pills`] = pills;

      const quote = await page.locator("#quote figure").screenshot({ path: file(mode, "quote") });
      await checkLuminance(mode, "quote", quote);
      captures[`${mode.name}/quote`] = quote;

      if (mode.name !== "dark-class") {
        await page.addStyleTag({ content: `${cssVars(QUOTE_VARS[vars])}\n${original("quote-card")}` });
        await page.evaluate((text) => {
          const doodle = document.querySelector("#quote figure > span + span")!.innerHTML;
          const el = document.createElement("div");
          el.id = "quote-original";
          el.className = "qcard";
          el.innerHTML = `<span class="mark">"</span>${doodle.replace("<svg", '<svg class="doodle"')}<p></p><div class="attr">a note to myself</div>`;
          el.querySelector("p")!.textContent = text;
          // Drop the page-layout margin the original carried; the port leaves spacing to the caller.
          el.style.marginTop = "0";
          // sleek-portfolio's body sets line-height: 24px (a px value, inherited as-is). Preflight's
          // unitless 1.5 would give the 12px attribution an 18px line and make the original 6px short.
          el.style.lineHeight = "24px";
          document.querySelector("#quote")!.append(el);
        }, await page.locator("#quote blockquote p").textContent());
        const orig = await page.locator("#quote-original").screenshot({ path: file(mode, "quote-original") });
        await compareOriginal(`${mode.name} quote`, quote, orig);
        await page.evaluate(() => document.querySelector("#quote-original")!.remove());
      }

      await page.emulateMedia({ reducedMotion: "reduce" });
      for (const name of EXAMPLES) {
        const example = page.locator("#" + name);
        await example.scrollIntoViewIfNeeded();
        await example.evaluate(async (el) => {
          await Promise.all(Array.from(el.querySelectorAll("img"), img => img.decode().catch(() => {})));
          await Promise.all(el.getAnimations({ subtree: true }).map(animation => animation.finished));
        });
        const png = await example.screenshot({ path: file(mode, name) });
        if (!NO_LUMINANCE.has(name)) await checkLuminance(mode, name, png);
        captures[`${mode.name}/${name}`] = png;
      }

      for (const f of SCROLLS) {
        const tag = `reading-${f * 100}`;
        await scrollArticle(page, f);
        const state = await page.evaluate(() => {
          const bar = document.querySelector('[role="progressbar"]')!;
          return { now: bar.getAttribute("aria-valuenow"), opacity: getComputedStyle(bar).opacity };
        });
        report(`${mode.name} ${tag}: aria-valuenow ${state.now}, opacity ${state.opacity}`,
          state.now === String(f * 100) && state.opacity === "1");
        await page.screenshot({ path: file(mode, `${tag}-full`) });
        const band = await page.screenshot({ path: file(mode, `${tag}-band`), clip: BAND });
        await checkLuminance(mode, tag, band);
        captures[`${mode.name}/${tag}`] = band;

        if (mode.name !== "dark-class") {
          const style = await page.addStyleTag({ content: `${cssVars(READING_VARS[vars])}\n${original("reading-progress")}` });
          await page.evaluate((p) => {
            document.querySelector<HTMLElement>('[role="progressbar"]')!.style.visibility = "hidden";
            const el = document.createElement("div");
            el.id = "reading-original";
            el.className = "reading shown";
            el.innerHTML = `<span class="reading-pill"><span class="reading-track"><span class="reading-fill" style="transform:scaleX(${p})"></span></span><span class="reading-label">${Math.round(p * 100)}%</span></span>`;
            document.body.append(el);
          }, f);
          await page.waitForTimeout(350);
          const orig = await page.screenshot({ path: file(mode, `${tag}-band-original`), clip: BAND });
          await compareOriginal(`${mode.name} ${tag}`, band, orig);
          await style.evaluate((el) => (el as Element).remove());
          await page.evaluate(() => {
            document.querySelector("#reading-original")!.remove();
            document.querySelector<HTMLElement>('[role="progressbar"]')!.style.visibility = "";
          });
        }
      }

      report(`${mode.name}: no page errors${errors.length ? ` (${errors.join("; ")})` : ""}`, errors.length === 0);
      await close();
    }

    for (const name of ["pills", "quote", ...EXAMPLES.filter((n) => !NO_PARITY.has(n)), ...SCROLLS.map((f) => `reading-${f * 100}`)]) {
      const d = await tools.diff(captures[`dark-class/${name}`], captures[`dark-system/${name}`]);
      const ok = !("sizeMismatch" in d) && d.max <= 2;
      report(`parity ${name}: dark-class vs dark-system ${JSON.stringify(d)}`, ok);
    }
  } finally {
    await browser.close();
    server.kill();
  }

  console.log(results.join("\n"));
  console.log(`\n${results.length - failures.length}/${results.length} checks passed. Screenshots: ${OUT}`);
  if (failures.length) process.exit(1);
}

await main();
