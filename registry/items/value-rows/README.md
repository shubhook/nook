# Value Rows

A definition list for computed output: label, value in monospace, and a copy icon button per row. Rows highlight on hover and have no dividers. In a container at least 28rem wide, the label takes a 128px column and the value sits beside it. In a narrower container, the value drops under its label so long values such as IPv6 addresses or hashes get the full width.

```bash
npx shadcn@latest add https://nook-shubhook.vercel.app/r/value-rows.json
```

```tsx
<ValueRows rows={[{ label: "Network", value: "10.0.0.0/24" }, { label: "Hosts", value: "254", noCopy: true }]} />
```

## Integration prompt

> Use it for tool output a user will copy from. Put it in a bordered or filled panel; the list brings its own 8px padding. Set `noCopy` on rows nobody will paste (counts, booleans). Pass `onCopy` if the app has a toast system. `rowsText(rows)` gives "label: value" lines for a Copy-all or Download button.

## Check the result

- Resize the container, not the window: the layout switches at 28rem.
- Copy puts the exact value on the clipboard; the icon turns into a check for 1.4 seconds and screen readers hear "Copied".
- A 64-character hash wraps inside the value cell without horizontal scroll.
- Triple-clicking a value selects just that value.

## Props

| Prop     | Type | Default |
| -------- | ---- | ------- |
| `rows`   | `{ label: string; value: string; noCopy?: boolean; hint?: ReactNode }[]` | required |
| `onCopy` | `(row) => void` | none |

Every other `<dl>` prop except `children` is passed through. Row labels are React keys, so keep them unique.

## Requirements

Tailwind v4 (container queries are built in). Tailwind's default `neutral` palette. `navigator.clipboard` needs a secure context. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

The copy and check icons are from Phosphor Icons (MIT), inlined. Ported from etch, whose colours are CSS variables. The look follows etch's pitch black redesign, which is dark only. Its greys map to the nearest Tailwind `neutral` shades, and the light palette is Nook's own. etch confirmed copies with a `sonner` toast. This port shows a check on the button and exposes `onCopy` for apps that want a toast.
