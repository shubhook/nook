# Chat Composer

A message box that starts one row tall and grows with the text up to 120px, then scrolls. Enter sends and Shift+Enter adds a line; Enter during IME composition does nothing. The send button is grey while the box is empty and turns into a blue gradient once there is text.

```bash
npx shadcn@latest add https://nook-shubhook.vercel.app/r/chat-composer.json
```

```tsx
<ChatComposer placeholder="Message #general" onSend={(text) => socket.send(text)} maxLength={4000} />
```

## Integration prompt

> Render the composer under the message list. `onSend` gets the trimmed text; return `false` when the send could not start (for example, offline) so the draft stays. Pass the server's message length limit as `maxLength`. Use `textareaRef` to focus the box after switching channels. Add outer padding with `className`.

## Check the result

- Typing five lines grows the box; at 120px it stops growing and scrolls. A single line shows no scrollbar.
- Enter sends and clears; Shift+Enter inserts a newline; a whitespace-only draft does not send.
- Returning `false` from `onSend` keeps the draft.
- Japanese or Chinese IME input: pressing Enter to confirm a candidate does not send.

## Props

| Prop          | Type | Default |
| ------------- | ---- | ------- |
| `placeholder` | `string` | required; also the textarea's accessible name |
| `onSend`      | `(text: string) => boolean \| void` | required |
| `maxLength`   | `number` | none |
| `textareaRef` | `Ref<HTMLTextAreaElement>` | none |

Every other `<form>` prop except `onSubmit` is passed through.

## Requirements

Tailwind's default `neutral`, `zinc` and `blue` palettes. The send gradient is huddle's `#2965ec` to `#5c89f8`. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from huddle's `Composer`, which was dark-only and took its length limit from a shared protocol package. The light palette is new. Dark values are the nearest `neutral` and `zinc` shades to huddle's panel tokens. The page padding around the box is left to the caller.
