# Fill Slider

A 36px numeric control where the whole track is the slider. A darker fill grows from the left to the current value, the label sits inside the track on the left, and the value sits on the right in monospace. A transparent native range input covers the track, so drag, click, arrow keys and screen readers behave as they do for any range input.

```bash
npx shadcn@latest add https://shubhook.github.io/nook/r/fill-slider.json
```

```tsx
<FillSlider label="Radius" value={radius} min={0} max={48} unit="px" onChange={setRadius} />
```

## Integration prompt

> Use it for bounded numbers in a settings or inspector panel. Keep labels to one or two words so they don't collide with the value. Set `step` to the precision you want shown; a step of 0.1 shows one decimal. For unbounded values such as widths, use Nook's `number-field` instead.

## Check the result

- Dragging moves the fill smoothly, and the fill reaches the right edge exactly at `max`.
- Tab focuses the control and draws an outline around the track; arrow keys change the value by `step`.
- Hovering shows a thin marker at the fill's edge.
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

Tailwind's default `zinc` palette. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from etch, whose colours were CSS variables on a `data-theme` attribute. They map to Tailwind `zinc` shades (largest OKLab gap 0.053, for dark-mode muted text). The original slid the fill with the `motion` package; this port uses a 200ms CSS transform transition with the same curve. etch showed one decimal for any fractional step; this port uses the step's own precision.
