# Fill Slider

A 32px numeric control where the whole track is the slider. A flat fill with a bright line along its bottom edge grows from the left to the current value, the label sits inside the track on the left, and the value sits on the right in monospace. A transparent native range input covers the track, so drag, click, arrow keys and screen readers behave as they do for any range input.

```bash
npx shadcn@latest add https://nook-shubhook.vercel.app/r/fill-slider.json
```

```tsx
<FillSlider label="Radius" value={radius} min={0} max={48} unit="px" onChange={setRadius} />
```

## Integration prompt

> Use it for bounded numbers in a settings or inspector panel. Keep labels to one or two words so they don't collide with the value. Set `step` to the precision you want shown; a step of 0.1 shows one decimal. For unbounded values such as widths, use Nook's `number-field` instead.

## Check the result

- Dragging moves the fill smoothly, and the fill reaches the right edge exactly at `max`.
- Tab focuses the control and draws an outline around the track; arrow keys change the value by `step`.
- The 2px line under the fill ends where the fill ends.
- With reduced motion on, the fill jumps instead of gliding.

## Props

| Prop       | Type | Default |
| ---------- | ---- | ------- |
| `label`    | `string` | required |
| `value`    | `number` | required |
| `min`, `max` | `number` | required |
| `step`     | `number` | `1` |
| `unit`     | `string` | `""` |
| `onChange` | `(value: number) => void` | required |
| `format`   | `(value: number) => string` | as many decimals as `step` |

Other `<input>` props (`id`, `name`, `disabled`, `aria-*`) go to the range input.

## Requirements

Tailwind's default `neutral` palette. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from etch, whose colours are CSS variables. The look follows etch's pitch black redesign, which is dark only. Its greys map to the nearest Tailwind `neutral` shades, and the light palette is Nook's own. The original slid the fill with the `motion` package; this port uses a 200ms CSS transform transition with the same curve. etch showed one decimal for any fractional step; this port uses the step's own precision.
