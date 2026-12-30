# Segmented Control

Two to five equal-width options in a 32px sunken track. A flat pill sits under the selected option and slides to a new one in 280ms. It is a radio group: Tab reaches the selected option, and arrow keys, Home and End change the selection.

```bash
npx shadcn@latest add https://nook-showcase.vercel.app/r/segmented-control.json
```

```tsx
<SegmentedControl label="Format" value={format} onChange={setFormat} options={[{ value: "png", label: "PNG" }, { value: "svg", label: "SVG" }]} />
```

## Integration prompt

> Use it for a small set of mutually exclusive choices that change a view or an output right away. Keep labels short enough to fit an equal share of the width. For more than five options, or long labels, use a select. `label` is the group's accessible name.

## Check the result

- Clicking an option slides the pill under it and recolours the label.
- Keyboard: Tab lands on the selected option only; Left/Right/Up/Down wrap around; Home and End jump to the ends.
- A screen reader announces a radio group with the label, and each option as checked or not.
- With reduced motion on, the pill moves without sliding.

## Props

| Prop       | Type | Default |
| ---------- | ---- | ------- |
| `label`    | `string` | required |
| `value`    | `T extends string` | required |
| `options`  | `{ value: T; label: ReactNode }[]` | required |
| `onChange` | `(value: T) => void` | required |

Every other `<div>` prop except `onChange` and `children` is passed through.

## Requirements

Tailwind's default `neutral` palette. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from etch, whose colours are CSS variables. The look follows etch's pitch black redesign, which is dark only. Its greys map to the nearest Tailwind `neutral` shades, and the light palette is Nook's own. The original moved the pill with `motion`'s shared `layoutId`. Here one pill is translated by the selected index, which works because the options are equal width (etch now sizes them by label). Arrow-key navigation and roving tab focus are new.
