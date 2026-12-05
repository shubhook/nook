# Value Rows

A definition list for computed output: label, value in monospace, and a small Copy button per row. In a container at least 28rem wide, the label takes a 128px column and the value sits beside it. In a narrower container, the value drops under its label so long values such as IPv6 addresses or hashes get the full width.

```bash
npx shadcn@latest add https://shubhook.github.io/nook/r/value-rows.json
```

```tsx
<ValueRows rows={[{ label: "Network", value: "10.0.0.0/24" }, { label: "Hosts", value: "254", noCopy: true }]} />
```

## Integration prompt

> Use it for tool output a user will copy from. Put it in a bordered panel; the rows draw only the lines between them. Set `noCopy` on rows nobody will paste (counts, booleans). Pass `onCopy` if the app has a toast system. `rowsText(rows)` gives "label: value" lines for a Copy-all or Download button.

## Check the result

- Resize the container, not the window: the layout switches at 28rem.
- Copy puts the exact value on the clipboard; the button reads "Copied" for 1.4 seconds.
- A 64-character hash wraps inside the value cell without horizontal scroll.
- Triple-clicking a value selects just that value.

## Props

| Prop     | Type | Default |
| -------- | ---- | ------- |
| `rows`   | `{ label: string; value: string; noCopy?: boolean; hint?: ReactNode }[]` | required |
| `onCopy` | `(row) => void` | none |

Every other `<dl>` prop except `children` is passed through. Row labels are React keys, so keep them unique.

## Requirements

Tailwind v4 (container queries are built in). Tailwind's default `zinc` palette. `navigator.clipboard` needs a secure context. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from etch, whose colours were CSS variables on a `data-theme` attribute. They map to Tailwind `zinc` shades (largest OKLab gap 0.053, for dark-mode muted text). etch confirmed copies with a `sonner` toast. This port shows "Copied" on the button and exposes `onCopy` for apps that want a toast.
