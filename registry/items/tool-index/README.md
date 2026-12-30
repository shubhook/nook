# Tool Index

Every destination on one screen: two columns of grouped rows under a search field. A small groove slides to the row you point at. With `match`, pasting text anywhere on the page lists the items that can open it under "Open it in".

```bash
npx shadcn@latest add https://nook-showcase.vercel.app/r/tool-index.json
```

```tsx
<ToolIndex
  items={[{ id: "json", title: "JSON", group: "Text", icon: <BracesIcon />, keywords: "format" }]}
  match={(text) => (isJson(text) ? ["json"] : [])}
  onSelect={(item, text) => open(item.id, text)}
/>
```

## Integration prompt

> Use it as a home page or inside a menu for an app with roughly 8 to 40 destinations. Keep item ids stable. `match` runs on each paste and on renders while pasted text is showing, so keep it fast and return ids best first. When it returns none, the paste becomes a search. `onSelect` gets the pasted text as its second argument; open the item with it. Render only one index with `match` or `onFile` at a time, because they listen on the window. Use `onPoint` to preload or preview, for example with Nook's `engraving`.

## Check the result

- Pasting with nothing focused fills the field and lists the matches; pasting into another input on the page is left alone.
- Up and Down move through results, Enter opens the active one, Escape clears.
- The groove lines up with the active row after a window resize.
- A search with no match says so.

## Props

| Prop | Type | Default |
| ---- | ---- | ------- |
| `items` | `{ id: string; title: string; group: string; icon?: ReactNode; keywords?: string }[]` | required |
| `onSelect` | `(item, text?: string) => void` | required |
| `onPoint` | `(item) => void` | none |
| `current` | `string` | none |
| `match` | `(text: string) => readonly string[]` | none |
| `onFile` | `(file: File) => void` | none |
| `placeholder` | `string` | `"Search"`, or `"Search, or paste anything"` with `match` |

`items` may carry extra fields; the callbacks get the same objects back. Every other `<div>` prop except `children` is passed through.

## Requirements

Tailwind's default `neutral` palette. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from etch's `ToolIndex`. etch is dark only and pitch black. Its greys map to the nearest Tailwind `neutral` shades, and the light palette is Nook's own. etch's tool registry, text detection and image opening became `items`, `match` and `onFile`. The groove moved with `motion`'s shared `layoutId`; here one mark is measured and moved with a CSS transition. The search is a word match on title, group and keywords. Icons are from Phosphor Icons (MIT), inlined.
