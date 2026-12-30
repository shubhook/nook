# Settings Panel

A panel of titled settings sections. When the sections name more than one tab, a segmented tab bar appears and the content slides in from the side of the tab you picked. With `onClose` it gets a header and a close button.

```bash
npx shadcn@latest add https://nook-shubhook.vercel.app/r/settings-panel.json
```

```tsx
<SettingsPanel label="Settings" className="w-72" sections={[
  { id: "frame", title: "Frame", tab: "Layout", content: <FillSlider … /> },
  { id: "colors", title: "Colours", tab: "Style", content: <ColorField … /> },
]} />
```

## Integration prompt

> Put it to the right of the work area, 260 to 340px wide and full height. On phones, render it under the work area at about half the screen height (`h-[52dvh] rounded-b-none`) with `onClose`, so each change shows while you make it. Fill sections with Nook's `fill-slider`, `switch-row`, `segmented-control`, `color-field` and `swatch-list`. Give it a `key` per page or tool to reset the open tab.

## Check the result

- One tab name, or none, shows no tab bar.
- Left and Right move between tabs and wrap around.
- A long section scrolls inside the panel while the tabs stay in place.
- Nothing slides on first render or with reduced motion on.

## Props

| Prop | Type | Default |
| ---- | ---- | ------- |
| `label` | `string` | required; also the header text with `onClose` |
| `sections` | `{ id: string; title: string; tab?: string; action?: ReactNode; content: ReactNode }[]` | required |
| `onClose` | `() => void` | none |

Every other `<aside>` prop except `children` is passed through. A section with no `tab` goes under the first one.

## Requirements

The tab slide uses `@starting-style`; browsers without it switch at once. Tailwind's default `neutral` palette. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from etch's `SettingsPanel`. etch is dark only and pitch black. Its greys map to the nearest Tailwind `neutral` shades, and the light palette is Nook's own. The outgoing tab no longer slides out before the new one slides in. Arrow keys on the tabs are new. etch's drag-to-resize edge and phone breakpoint live in its page layout and are not included.
