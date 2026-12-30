# Switch Row

A full-width 32px row for a boolean setting: label on the left, a 32×18 pill switch on the right. The whole row is the click target. The knob slides 14px, and the track takes the ink colour when on.

```bash
npx shadcn@latest add https://nook-shubhook.vercel.app/r/switch-row.json
```

```tsx
<SwitchRow label="Show line numbers" checked={lines} onChange={setLines} />
```

## Integration prompt

> Use it in settings panels for changes that apply immediately. Stack rows with no gap or a small one. Write the label as the "on" state ("Show line numbers", not "Line numbers on/off").

## Check the result

- Clicking the label text toggles the switch.
- Space and Enter toggle it with the keyboard; a screen reader announces a switch, on or off.
- With reduced motion on, the knob jumps.

## Props

| Prop       | Type | Default |
| ---------- | ---- | ------- |
| `label`    | `ReactNode` | required |
| `checked`  | `boolean` | required |
| `onChange` | `(checked: boolean) => void` | required |

Every other `<button>` prop except `onChange` and `children` is passed through.

## Requirements

Tailwind's default `neutral` palette. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from etch, whose colours are CSS variables. The look follows etch's pitch black redesign, which is dark only. Its greys map to the nearest Tailwind `neutral` shades, and the light palette is Nook's own. etch's `Toggle` animated the knob with `motion` and passed the track element to `onChange` to start other animations from it. This port uses a CSS transition and passes only the new value.
