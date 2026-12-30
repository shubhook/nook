# Number Field

A 32px monospace text field for numbers, with an optional unit inside on the right. While you type, it keeps text that isn't a number yet (an empty field, "1.") and commits each valid value in range. On blur it clamps to `min` and `max`. Up and Down arrows step the value, and Shift+arrow steps ten times as far.

```bash
npx shadcn@latest add https://nook-showcase.vercel.app/r/number-field.json
```

```tsx
<NumberField id="width" value={width} min={1} max={8000} unit="px" onChange={setWidth} />
```

## Integration prompt

> Use it for numbers without a natural range, such as widths, DPI or counts. Pair it with a `<label htmlFor>`. For bounded values that are better dragged, use Nook's `fill-slider`.

## Check the result

- Select all and delete: the field stays empty until blur, then shows the last valid value.
- Type a value above `max` and blur: the field shows `max`.
- ArrowUp adds `step`; Shift+ArrowUp adds ten steps; 0.1 + 0.2 shows 0.3, not 0.30000000000000004.
- On a phone, the decimal keypad opens.

## Props

| Prop       | Type | Default |
| ---------- | ---- | ------- |
| `value`    | `number` | required |
| `onChange` | `(value: number) => void` | required |
| `min`, `max` | `number` | unbounded |
| `step`     | `number` | `1` |
| `unit`     | `string` | none |

Other `<input>` props go to the input. `className` goes to the wrapper.

## Requirements

Tailwind's default `neutral` palette. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from etch, whose colours are CSS variables. The look follows etch's pitch black redesign, which is dark only. Its greys map to the nearest Tailwind `neutral` shades, and the light palette is Nook's own. Behaviour is unchanged from etch's `NumberInput`. `onBlur` and `onKeyDown` from the caller now run as well.
