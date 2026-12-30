# Copy Field

A 48px one-line field in monospace with a dark Copy button on the right. It shows the value without its `http(s)://` scheme and copies the full value. The button reads "Copied" for 1.4 seconds after a copy. While the value is `null`, the field shows a pending message and the button is disabled.

```bash
npx shadcn@latest add https://nook-showcase.vercel.app/r/copy-field.json
```

```tsx
<CopyField value={inviteUrl} pending="Creating link…" />
```

## Integration prompt

> Pass `null` while the link or code is being created, then the full string. Use `display` to change what is shown, for example to mask a token. Pass `onCopy` if the app has a toast system. Put any explanation, such as when the link expires, in a separate line under the field.

## Check the result

- Clicking Copy puts the full URL, with its scheme, on the clipboard, and the label changes to "Copied" then back.
- A long value truncates with an ellipsis and never pushes the button out of the field.
- In a context where the clipboard is blocked, nothing throws and the value stays selectable.

## Props

| Prop      | Type | Default |
| --------- | ---- | ------- |
| `value`   | `string \| null` | required |
| `pending` | `ReactNode` | `"Creating link…"` |
| `display` | `(value: string) => ReactNode` | strips `http://` or `https://` |
| `onCopy`  | `(value: string) => void` | none |

Every other `<div>` prop except `children` is passed through.

## Requirements

Tailwind's default `neutral`, `stone`, `zinc` and `blue` palettes. `navigator.clipboard` needs a secure context (HTTPS or localhost). The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from huddle's `CopyRow`. Huddle styled it twice: a 48px light box on the workspace setup page and a 40px dark row in the invite dialog. This port uses the 48px size with the light page colours and the dialog's dark colours. "Copied" is announced through an `aria-live` region.
