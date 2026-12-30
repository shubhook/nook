# History Dialog

A modal list of saved items, one 36px row each: icon, title, a muted detail, how long ago it was saved, and a delete button that appears on hover. It is a native `<dialog>`, so focus stays inside and Escape closes it.

```bash
npx shadcn@latest add https://nook-showcase.vercel.app/r/history-dialog.json
```

```tsx
<HistoryDialog open={open} onClose={() => setOpen(false)} items={saved} onSelect={restore} onDelete={remove} footer="Saved in this browser only." />
```

## Integration prompt

> Use it for recent files, past exports or drafts. Sort `items` newest first; the dialog keeps your order. Close it yourself in `onSelect` if picking an item should. `onDelete` runs at once with no confirmation, so offer an undo if the item can't be made again. Say in `footer` where the items are kept.

## Check the result

- Escape, the close button and a click on the backdrop each call `onClose`, and focus returns to what opened it.
- A long title is cut off before the time.
- On a touch screen the delete buttons are always visible.
- With no items, `empty` shows instead of the list.

## Props

| Prop | Type | Default |
| ---- | ---- | ------- |
| `open` | `boolean` | required |
| `onClose` | `() => void` | required |
| `items` | `{ id: string; title: string; detail?: string; icon?: ReactNode; createdAt: number }[]` | required |
| `onSelect` | `(item) => void` | required |
| `onDelete` | `(item) => void` | none; without it there are no delete buttons |
| `title` | `string` | `"History"` |
| `empty` | `ReactNode` | `"Nothing yet."` |
| `footer` | `ReactNode` | none |
| `className` | `string` | none |

`createdAt` is in milliseconds. `items` may carry extra fields; the callbacks get the same objects back.

## Requirements

Opening animates with `@starting-style`. Browsers without it (before Chrome 117, Safari 17.5 and Firefox 129) open it at once. Tailwind's default `neutral` palette. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from etch's `HistoryDialog`. etch is dark only and pitch black. Its greys map to the nearest Tailwind `neutral` shades, and the light palette is Nook's own. Loading and deleting from etch's browser storage are now up to the caller. The native `<dialog>` replaces etch's own focus trap. Deleted rows vanish at once instead of folding away. Icons are from Phosphor Icons (MIT), inlined.
