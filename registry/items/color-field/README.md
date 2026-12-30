# Color Field

A 32px field that takes any CSS colour, with a swatch on the left. The swatch opens a picker under the field with a saturation and brightness area, a hue strip and an opacity strip. The picker writes hex.

```bash
npx shadcn@latest add https://nook-showcase.vercel.app/r/color-field.json
```

```tsx
<ColorField id="brand" value={color} onChange={setColor} />
```

## Integration prompt

> Use it in settings panels where people paste brand colours. `value` is whatever was typed, so it can be invalid mid-edit; check it with `CSS.supports("color", value)` before using it elsewhere. Pair it with a `<label htmlFor>`. Set `alpha={false}` when the output has no transparency.

## Check the result

- Typing `rebeccapurple` or `oklch(0.7 0.15 200)` updates the swatch and picker.
- Dragging to the grey edge and back keeps the hue.
- Arrow keys move each handle by 1%, and Shift+arrow by 10%.
- An invalid colour turns the text red and hides the picker.

## Props

| Prop | Type | Default |
| ---- | ---- | ------- |
| `value` | `string` | required |
| `onChange` | `(value: string) => void` | required |
| `alpha` | `boolean` | `true` |

Other `<input>` props go to the text input. `className` goes to the wrapper.

## Requirements

Opening animates with `@starting-style`. Browsers without it (before Chrome 117, Safari 17.5 and Firefox 129) open it at once. Tailwind's default `neutral` palette. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from etch's `ColorField`. etch is dark only and pitch black. Its greys map to the nearest Tailwind `neutral` shades, and the light palette is Nook's own. etch parsed colours with its own 150-line module; this port reads hex itself and lets a one-pixel canvas read everything else, so a typed wide-gamut colour is clipped to sRGB once you use the picker. Values that depend on the page, such as `var(--x)`, open the picker on black.
