# Export Menu

A split button. The left part runs the main export in one click. The caret opens a menu with an editable file name and the other formats.

```bash
npx shadcn@latest add https://nook-showcase.vercel.app/r/export-menu.json
```

```tsx
<ExportMenu name={name} onNameChange={setName} actions={[
  { id: "png", label: "Download PNG", onSelect: downloadPng },
  { id: "copy", label: "Copy PNG", icon: "copy", onSelect: copyPng },
]} />
```

## Integration prompt

> Put it at the end of the top bar. The first action is the button, so make it the export most people want. Start clipboard writes directly in `onSelect`; the browser refuses them after an await. The component shows no confirmation, so show a toast from `onSelect` if the app has one. Set `disabled` while there is nothing to export.

## Check the result

- The caret opens the menu with focus on the first item; arrows, Home and End move, and Escape returns focus to the caret.
- Enter in the name field closes the menu; Tab steps from the name into the items.
- A press outside closes the menu.
- With one action and no `onNameChange`, there is no caret.

## Props

| Prop | Type | Default |
| ---- | ---- | ------- |
| `actions` | `[ExportAction, ...ExportAction[]]` | required |
| `name` | `string` | `""` |
| `onNameChange` | `(name: string) => void` | none; without it there is no name field |

An `ExportAction` is `{ id: string; label: string; icon?: "download" | "copy" | "link"; disabled?: boolean; onSelect: () => void }`. `icon` defaults to `"download"`. Every other `<div>` prop except `children` is passed through.

## Requirements

Opening animates with `@starting-style`. Browsers without it (before Chrome 117, Safari 17.5 and Firefox 129) open it at once. Tailwind's default `neutral` palette. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from etch's `ExportMenu`. etch is dark only and pitch black. Its greys map to the nearest Tailwind `neutral` shades, and the light palette is Nook's own. etch ran the actions itself, showed toasts and saved to history; here `onSelect` does all of that. "Copy link to this" was built in and is now an ordinary action. The closing fade is gone. Icons are from Phosphor Icons (MIT), inlined.
