# Text Pane

A titled text input that fills its box, in 13px monospace. The header counts characters and lines and has one button: Paste while the field is empty, Clear once it isn't. Clear offers Undo until you type again. Dropping a text file replaces the content.

```bash
npx shadcn@latest add https://nook-shubhook.vercel.app/r/text-pane.json
```

```tsx
<TextPane label="Input" value={text} onChange={setText} placeholder="Paste or type here" className="h-80" />
```

## Integration prompt

> Use it for long pasted input in converters, formatters and diff tools. Put it beside the output. Give it a height. Set `wrap` for prose and leave it off for code.

## Check the result

- Clear then Undo restores the exact text and focuses the field.
- Paste asks for clipboard permission once; if it is refused, the header says to paste into the field.
- Dropping a binary file or one over `maxFileSize` shows an error and keeps the text.
- A long title or error does not push the button out of the pane.

## Props

| Prop | Type | Default |
| ---- | ---- | ------- |
| `label` | `string` | required |
| `value` | `string` | required |
| `onChange` | `(value: string) => void` | required |
| `wrap` | `boolean` | `false` |
| `maxFileSize` | `number` | `5e6` |

Other `<textarea>` props go to the textarea. `className` goes to the pane.

## Requirements

The Paste button needs a secure context. Tailwind's default `neutral` palette. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from the input side of etch's `TextTool`. etch is dark only and pitch black. Its greys map to the nearest Tailwind `neutral` shades, and the light palette is Nook's own. etch put Undo and errors in `sonner` toasts; here they are in the header. etch also made Tab insert two spaces, which this port drops so Tab still moves focus.
