# Drop Target

A work area that takes files dropped anywhere on it, pasted on the page, or chosen with a button. With no children it shows a title, a hint and the button. While a file is dragged over, a dashed "Drop to add" overlay covers it.

```bash
npx shadcn@latest add https://nook-showcase.vercel.app/r/drop-target.json
```

```tsx
<DropTarget accept="image/*" multiple title="Drop images here" hint="Or paste them." onFiles={add} className="h-96">
  {images.length > 0 && <Gallery images={images} />}
</DropTarget>
```

## Integration prompt

> Wrap the whole work area, not a small box, so a drop lands anywhere. Pass children only once there is work to show. `accept` limits the file picker only, so check the type and size in `onFiles`. Pass `pickerRef` to open the picker from an "Add more" button. Set `paste={false}` on all but one target when a page has several.

## Check the result

- Dragging a file over a child element keeps the overlay steady; dragging text or a link does not show it.
- Choosing the same file twice in a row calls `onFiles` both times.
- Copy an image and paste: `onFiles` gets it.
- Without `multiple`, dropping three files gives one.

## Props

| Prop | Type | Default |
| ---- | ---- | ------- |
| `onFiles` | `(files: File[]) => void` | required |
| `title` | `string` | required |
| `hint` | `string` | none |
| `accept` | `string` | any file |
| `multiple` | `boolean` | `false` |
| `buttonLabel` | `string` | `"Choose file"` or `"Choose files"` |
| `artwork` | `ReactNode` | none |
| `paste` | `boolean` | `true` |
| `pickerRef` | `RefObject<HTMLInputElement \| null>` | none |
| `className` | `string` | none |
| `children` | `ReactNode` | none |

## Requirements

Tailwind's default `neutral` palette. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from etch's `DropTarget`. etch is dark only and pitch black. Its greys map to the nearest Tailwind `neutral` shades, and the light palette is Nook's own. etch always drew the tool's engraving; here that is the `artwork` slot, which takes Nook's `engraving` or any picture. The separate `empty` flag is gone: no children means empty.
