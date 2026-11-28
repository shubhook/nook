# Nook

A personal component library distributed the shadcn way. Components are copied into your project as source by the shadcn CLI. There is no npm package.

```bash
npx shadcn@latest add https://shubhook.github.io/nook/r/status-pill.json
```

The target project needs a `components.json` (from `npx shadcn init`) and Tailwind v4.

## Components

| Name | What it is |
| --- | --- |
| [`quote-card`](registry/items/quote-card/README.md) | A bordered card with a short quote, attribution and corner doodle |
| [`reading-progress`](registry/items/reading-progress/README.md) | A bottom-of-screen pill showing scroll progress through an article |
| [`status-pill`](registry/items/status-pill/README.md) | A tinted chip with a coloured dot |

## Layout

```
registry/
  items/<name>/      component source, meta.json, README.md
  scripts/generate.ts  writes registry.json from items/
  scripts/match-color.ts  nearest Tailwind palette colours to a hex, by OKLab distance
  registry.json      shadcn registry index (generated, committed)
  public/r/          `shadcn build` output, deployed to GitHub Pages (gitignored)
playground/          throwaway Vite app for install tests
  index.html         stock Tailwind: dark follows prefers-color-scheme
  class-dark.html    same app, dark follows a .dark class (@custom-variant)
  scripts/screenshots.ts  Playwright captures and checks for every component
```

## Adding a component

1. Create `registry/items/<name>/` with `<name>.tsx`, `meta.json` (`title`, `description`, optional `type`, default `registry:component`) and a `README.md`.
2. Run `bun run registry:build`. The generator reads each file's imports: npm packages become `dependencies`, `@/lib/utils` becomes the `utils` registry dependency, and any `next/*` import fails the build. The README's `## Requirements` section becomes the item's `docs`, which the CLI prints after install.
3. Install-test it into the playground:

   ```bash
   bun run registry:serve          # serves registry/public at http://localhost:4100
   cd /tmp && npx shadcn@latest add http://localhost:4100/r/<name>.json --yes \
     --cwd <repo>/playground
   ```

   Run `npx` from outside the repo. Inside it, bun's isolated workspace linker leaves a `shadcn` package in the tree without a linked bin, and `npx` fails with `shadcn: command not found`.

4. Use it in `playground/src/App.tsx`, then `bun run --cwd playground build`.
5. Run `bun run --cwd playground screenshots` (first time: `bunx playwright install --only-shell chromium` in `playground/`). It captures every component in light mode, system dark mode and class dark mode, writes PNGs to `playground/.screenshots/`, and exits non-zero if:
   - a capture is mostly dark in light mode, or mostly light in either dark mode (this catches a light background left on a dark page)
   - class dark and system dark render different pixels
   - a port drifts from its original CSS snapshot in `playground/scripts/originals/` (mean channel difference over 2, or more than 3% of pixels off by more than 8/255)

   Add the new component's selector to the script.

## Component rules

- Plain `.tsx` and Tailwind utility classes. No plugins, no theme tokens, no `@apply`.
- Match the original's colours with `bun run --cwd registry match-color '#hex'`, not by eye. Prefer one classic family (`neutral`, `zinc`, `stone`, `gray`, `slate`); the newer `mist`, `olive`, `taupe` and `mauve` raise the minimum Tailwind version.
- Anything non-default (a colour, a font, a `dark` variant setup) is documented in the component's README under `## Requirements`.
- No framework imports such as `next/link` or `next/image`. Components must install into Vite and Next alike.
- Copy, links and images come in as props.

Keep `playground/src/components` and `playground/src/lib` tracked in git. Tailwind v4 skips gitignored files when it scans for classes, so ignoring them strips the component's styles from the build.
