# Nook

Nook is a collection of React components for portfolios, chat, and web tools. Try selected components in the [live showcase](https://nook-showcase.vercel.app/) and install the source with shadcn.

![The Nook homepage with its interactive switch wordmark](docs/nook.png)

## Install a component

```bash
npx shadcn@latest add https://nook-showcase.vercel.app/r/status-pill.json
```

The target project needs a `components.json` (from `npx shadcn init`) and Tailwind v4.

## Components

| Component guide | Choose it when the request sounds like… |
| --- | --- |
| [`section-label`](registry/items/section-label/README.md) | Give a section a heading, item count and an optional link. |
| [`off-the-grid-tiles`](registry/items/off-the-grid-tiles/README.md) | Show what I am watching, reading and playing in a linked media bento. |
| [`heat-grid`](registry/items/heat-grid/README.md) | Display weekly contribution activity as a calendar heatmap. |
| [`quote-card`](registry/items/quote-card/README.md) | “Feature a pull quote” or “show a testimonial with attribution” |
| [`reading-progress`](registry/items/reading-progress/README.md) | “Show how far I’ve read” or “add an article scroll indicator” |
| [`status-pill`](registry/items/status-pill/README.md) | “Mark this project as live” or “show an archived status badge” |
| [`post-row`](registry/items/post-row/README.md) | List a blog post with its summary, date, reading time and tags. |
| [`pull-request-row`](registry/items/pull-request-row/README.md) | Show my open-source pull requests with status, repo and date. |
| [`work-row`](registry/items/work-row/README.md) | List jobs or projects with a role line, dates and an in-development mark. |
| [`tech-stack`](registry/items/tech-stack/README.md) | Show a project's tools as icon tiles with a +N overflow, or as labelled chips. |
| [`site-footer`](registry/items/site-footer/README.md) | End the page with a copyright line and social icon links. |
| [`theme-toggle`](registry/items/theme-toggle/README.md) | Add a light/dark switch that remembers the choice. |
| [`initials-avatar`](registry/items/initials-avatar/README.md) | Show a user as coloured initials that become their photo once it loads. |
| [`copy-field`](registry/items/copy-field/README.md) | Show an invite link or code with a Copy button. |
| [`chat-composer`](registry/items/chat-composer/README.md) | Add a message box that grows with the text and sends on Enter. |
| [`message-feed`](registry/items/message-feed/README.md) | Render a chat transcript with grouped messages, day dividers and delivery state. |
| [`fill-slider`](registry/items/fill-slider/README.md) | Edit a bounded number in a settings panel by dragging a filled track. |
| [`segmented-control`](registry/items/segmented-control/README.md) | Pick one of a few options, such as an export format. |
| [`switch-row`](registry/items/switch-row/README.md) | Turn a setting on or off from a labelled row. |
| [`number-field`](registry/items/number-field/README.md) | Type a width or other unbounded number with a unit and arrow-key steps. |
| [`value-rows`](registry/items/value-rows/README.md) | Show computed results as label, value and Copy rows. |
| [`engraving`](registry/items/engraving/README.md) | Draw an engraved 3D object for a hero or empty state that follows the pointer. |
| [`tool-index`](registry/items/tool-index/README.md) | List every tool or page with search, and let people paste anything to find what opens it. |
| [`drop-target`](registry/items/drop-target/README.md) | Let people drop, paste or choose files anywhere on a work area. |
| [`text-pane`](registry/items/text-pane/README.md) | Take long pasted text with Paste, Clear and Undo buttons. |
| [`export-menu`](registry/items/export-menu/README.md) | Export with one click, with the file name and other formats in a menu. |
| [`color-field`](registry/items/color-field/README.md) | Type or pick a colour, with hue and opacity strips. |
| [`swatch-list`](registry/items/swatch-list/README.md) | Choose a background, theme or aspect ratio from presets. |
| [`select-menu`](registry/items/select-menu/README.md) | Replace a native select with a dropdown that matches the UI. |
| [`settings-panel`](registry/items/settings-panel/README.md) | Put tabbed settings beside the work area. |
| [`history-dialog`](registry/items/history-dialog/README.md) | Show recent files or past exports in a modal, with delete. |
| [`edge-fade`](registry/items/edge-fade/README.md) | Fade the edges of a row that scrolls sideways. |
| [`bounce-scroll`](registry/items/bounce-scroll/README.md) | Make a scroll area stretch and bounce at its ends. |

For local install testing, run `bun install`, `bun run registry:build`, then `bun run registry:serve`. Use `http://localhost:4100/r/<name>.json` as the install URL.

## Run and deploy the showcase

Run `bun install` and `bun run playground:dev` to work on the site. For a production preview, run `bun run build` and `bun run --cwd playground vite preview`. The production build includes all install endpoints under `/r/`.

Import the repository into Vercel with its root directory set to the repository root. The checked-in `vercel.json` installs the Bun workspace, runs the production build, and publishes `playground/dist`. The production domain is `nook-showcase.vercel.app`. Commands copied from the site use the deployment origin.

Existing projects rooted at `playground` use `playground/vercel.json` to run the same build and publish `dist`. Keep Vercel’s option to include source files outside the root directory enabled so the build can read the registry workspace.

## Layout

```
registry/
  items/<name>/      component source, meta.json, README.md
  scripts/generate.ts  writes registry.json from items/
  scripts/match-color.ts  nearest Tailwind palette colours to a hex, by OKLab distance
  registry.json      shadcn registry index (generated, committed)
  public/r/          generated install JSON, copied to playground/dist/r at build time
playground/          Vite showcase and component fixtures
  index.html         public showcase
  fixtures.html      regression fixtures with system dark mode
  class-dark.html    regression fixtures with class dark mode
  scripts/screenshots.ts  Playwright captures and checks for every component
```

## Adding a component

1. Create `registry/items/<name>/` with `<name>.tsx`, `meta.json` (`title`, `description`, optional `type`, default `registry:component`) and a `README.md`.
   Add a request to the catalog above. In the component guide, include an integration prompt an agent can follow, the visual and behavioral details to preserve, and checks it can perform in the target app. Use [Reading Progress](registry/items/reading-progress/README.md) as the worked example.

2. Run `bun run registry:build`. The generator reads each file's imports: npm packages become `dependencies`, `@/lib/utils` becomes the `utils` registry dependency, and any `next/*` import fails the build. The README's `## Requirements` section becomes the item's `docs`, which the CLI prints after install.
3. Install-test it into the playground:

   ```bash
   bun run registry:serve          # serves registry/public at http://localhost:4100
   cd /tmp && npx shadcn@latest add http://localhost:4100/r/<name>.json --yes \
     --cwd <repo>/playground
   ```

   Run `npx` from outside the repo. Inside it, bun's isolated workspace linker leaves a `shadcn` package in the tree without a linked bin, and `npx` fails with `shadcn: command not found`.

4. Add a regression fixture in `playground/src/App.tsx`, then run `bun run build`.
5. Run `bun run --cwd playground screenshots` (first time: `bunx playwright install --only-shell chromium` in `playground/`). It captures every component in light mode, system dark mode and class dark mode, writes PNGs to `playground/.screenshots/`, and exits non-zero if:
   - a capture is mostly dark in light mode, or mostly light in either dark mode (this catches a light background left on a dark page)
   - class dark and system dark render different pixels
   - a port drifts from its original CSS snapshot in `playground/scripts/originals/` (mean channel difference over 2, or more than 3% of pixels off by more than 8/255)

   Give the example a section id and add it to `EXAMPLES` in the script.

## Component rules

- Plain `.tsx` and Tailwind utility classes. No plugins, no theme tokens, no `@apply`.
- Match the original's colours with `bun run --cwd registry match-color '#hex'`, not by eye. Prefer one classic family (`neutral`, `zinc`, `stone`, `gray`, `slate`); the newer `mist`, `olive`, `taupe` and `mauve` raise the minimum Tailwind version.
- Anything non-default (a colour, a font, a `dark` variant setup) is documented in the component's README under `## Requirements`.
- No framework imports such as `next/link` or `next/image`. Components must install into Vite and Next alike.
- Copy, links and images come in as props.

Keep `playground/src/components` and `playground/src/lib` tracked in git. Tailwind v4 skips gitignored files when it scans for classes, so ignoring them strips the component's styles from the build.
