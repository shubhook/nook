# Tech Stack

Two views of a project's stack. `TechRow` draws 32px dashed tiles with one icon each, and folds anything past `limit` into a "+N" tile whose tooltip names the rest. `TechList` draws small pill chips with an icon and the name, for a detail view.

```bash
npx shadcn@latest add https://nook-showcase.vercel.app/r/tech-stack.json
```

```tsx
import { siReact, siTypescript } from "simple-icons";

const icon = (si: { path: string }) => <svg viewBox="0 0 24 24" fill="currentColor"><path d={si.path} /></svg>;
const stack = [{ name: "React", icon: icon(siReact) }, { name: "TypeScript", icon: icon(siTypescript) }];

<TechRow stack={stack} limit={5} />
<TechList stack={stack} />
```

## Integration prompt

> Build the `stack` array in the host app. Each icon is a 24×24-viewBox SVG with `fill="currentColor"`; simple-icons paths work as-is, and the component sizes the SVG. Use `TechRow` with a `limit` on cards and `TechList` on the expanded view. Keep names human-readable, because they become tooltips and screen-reader text.

## Check the result

- Every tile has a tooltip and screen-reader text with the tool's name.
- With more items than `limit`, the last tile reads "+N" and its tooltip lists the hidden names.
- Icons render in the text colour in both themes. Brand-coloured SVGs mean the icon is not using `currentColor`.

## Props

| Prop    | Type                                  | Default |
| ------- | ------------------------------------- | ------- |
| `stack` | `{ name: string; icon: ReactNode }[]` | required |
| `limit` | `number` (`TechRow` only)            | show all |

Every other `<ul>` prop is passed through.

## Requirements

Tailwind's default `neutral` palette. Icons are not included; simple-icons does not ship LinkedIn, so take that one from another set. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from sleek-portfolio's `TechRow` and `TechList`, which mapped a fixed set of keys to simple-icons and Phosphor. Here the caller supplies the icons.
