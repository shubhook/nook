# Engraving

A solid object drawn in engraved white lines on black, or dark ink on a light page. It turns toward the pointer and morphs in 420ms when `shape` changes. WebGL 2 draws it, and it draws nothing while it rests.

```bash
npx shadcn@latest add https://nook-shubhook.vercel.app/r/engraving.json
```

```tsx
<Engraving shape="qr" className="h-80 w-full" fallback={<QrIcon />} />
```

## Integration prompt

> Use it as the hero or empty-state picture for a tool, feature or file type, and pick the shape that matches the subject. Give it a height; the object fills the shorter side. Drive `shape` from what the user points at, for example with Nook's `tool-index`. It is decorative and hidden from screen readers, so name the thing in text beside it. Keep to one or two on a page, because each has its own WebGL context.

## Check the result

- Changing `shape` morphs one solid into the other, and a second change mid-morph starts once the first ends.
- The object turns with the mouse. With reduced motion on, it stays still and shapes swap at once.
- With WebGL off, `fallback` shows in the centre.
- In light mode the lines are dark on a transparent background.

## Props

| Prop | Type | Default |
| ---- | ---- | ------- |
| `shape` | `EngravingShape` | required |
| `fallback` | `ReactNode` | none |

Shapes: `play`, `capture`, `window`, `code`, `image`, `qr`, `seal`, `icon`, `diff`, `markdown`, `braces`, `lines`, `binary`, `regex`, `plane`, `link`, `key`, `hash`, `die`, `clock`, `calendar`, `sphere`, `wave`, `shadow`, `curve`.

Every other `<div>` prop except `children` is passed through.

## Requirements

WebGL 2 with `EXT_color_buffer_float`; other browsers get `fallback`. It installs two files, `engraving.tsx` and `engraving-shapes.ts`, which must stay in the same folder. Tailwind's default `neutral` palette. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from etch's home page. The shaders are unchanged apart from two no-op terms. etch named shapes after its tools; here they are named after what they draw. In light mode the canvas is inverted with CSS, so lit faces carry the most ink.
