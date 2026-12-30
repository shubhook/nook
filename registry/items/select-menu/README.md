# Select Menu

A 32px select whose open list matches the rest of the UI. The list is a native popover, so no parent clips it. It opens upward when there is no room below, and scrolls past 320px.

```bash
npx shadcn@latest add https://nook-shubhook.vercel.app/r/select-menu.json
```

```tsx
<SelectMenu id="language" value={language} onChange={setLanguage} options={[{ value: "ts", label: "TypeScript" }, { value: "go", label: "Go" }]} />
```

## Integration prompt

> Use it for 5 to 50 options, or when labels are too long for Nook's `segmented-control`. Pair it with a `<label htmlFor>` or pass `aria-label`. Use a native `<select>` instead when the value has to submit with a form or when phones are the main target.

## Check the result

- Enter, Space and the arrows open it; typing `py` jumps to Python; Enter picks; Escape and Tab close it.
- At the bottom of the window the list opens upward.
- It works inside a `<dialog>` and inside a container with `overflow: hidden`.
- Pressing outside closes it and leaves focus where you pressed.

## Props

| Prop | Type | Default |
| ---- | ---- | ------- |
| `value` | `T extends string` | required |
| `options` | `{ value: T; label: string }[]` | required |
| `onChange` | `(value: T) => void` | required |

Every other `<button>` prop except `children` is passed through.

## Requirements

The Popover API (Chrome 114, Safari 17, Firefox 125). Opening animates with `@starting-style`. Browsers without it (before Chrome 117, Safari 17.5 and Firefox 129) open it at once. Tailwind's default `neutral` palette. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from etch's `Select`. etch is dark only and pitch black. Its greys map to the nearest Tailwind `neutral` shades, and the light palette is Nook's own. etch rendered the list in a portal; this port uses the Popover API. The closing fade is gone. Icons are from Phosphor Icons (MIT), inlined.
