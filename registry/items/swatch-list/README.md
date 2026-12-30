# Swatch List

One choice from presets, in two layouts. `list` shows 28px rows with a 16px swatch, a name and an optional hint. `grid` shows bare swatches, eight to a line, and outlines the selected one. Both are native radio groups.

```bash
npx shadcn@latest add https://nook-showcase.vercel.app/r/swatch-list.json
```

```tsx
<SwatchList label="Background" layout="grid" value={background} onChange={setBackground}
  options={[{ value: "transparent", name: "None" }, { value: "#cdebd8", name: "Mint" }]} />
```

## Integration prompt

> Use `grid` for colours that need no name beside them, and `list` for named presets such as themes or aspect ratios. `value` is the background unless you set `css`, for example for a gradient. Pass `swatch` to draw something other than a colour. In a padded panel, add `-mx-2` to the list so the names line up with the headings.

## Check the result

- Tab reaches the selected option, and arrow keys change the selection.
- In the grid, hovering shows the name and screen readers announce it.
- `transparent` shows a checkerboard in both layouts.
- A value that isn't in `options` selects nothing.

## Props

| Prop | Type | Default |
| ---- | ---- | ------- |
| `label` | `string` | required |
| `value` | `T extends string`, or `null` | required |
| `options` | `{ value: T; name: string; css?: string; swatch?: ReactNode; hint?: ReactNode }[]` | required |
| `onChange` | `(value: T) => void` | required |
| `layout` | `"list" \| "grid"` | `"list"` |

Every other `<div>` prop except `onChange` and `children` is passed through.

## Requirements

Tailwind's default `neutral` palette. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from etch's `SwatchList`. etch is dark only and pitch black. Its greys map to the nearest Tailwind `neutral` shades, and the light palette is Nook's own. etch used buttons with `role="radio"`; these are real radio inputs, so the browser handles the arrow keys. etch's `actions` mode, a list of one-shot buttons, is left out.
