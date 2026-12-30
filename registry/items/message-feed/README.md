# Message Feed

A scrolling chat transcript. Consecutive messages from one sender within five minutes share a header (avatar, name, time). A rule with "Today", "Yesterday" or a weekday separates days. Messages you sent show "Sending", "Delivered" or "Not confirmed". System lines (joins, renames) sit in muted text with an icon.

The feed manages its scroll position. It starts at the newest message, follows new messages only while the reader is near the bottom or just sent one, and keeps the visible rows still when older messages load above.

```bash
npx shadcn@latest add https://nook-shubhook.vercel.app/r/message-feed.json
```

```tsx
<MessageFeed className="h-full" items={items} scrollKey={channelId} hasOlder={hasMore} loadingOlder={loading} onLoadOlder={loadMore} empty={<EmptyChannel />} />
```

## Integration prompt

> Give the feed a fixed or flex height; it scrolls itself. Map server messages to `{ kind: "message", id, sender, createdAt, text }`, oldest first. For optimistic sends, add the message with `delivery: "sending"` and a temporary id, then set `"delivered"` or `"failed"`. Pass the channel id as `scrollKey`. For pagination, prepend older messages and pass `hasOlder`, `loadingOlder` and `onLoadOlder`. Pass `avatar` per message to use the app's own avatar, such as Nook's `initials-avatar` with `size="sm"`.

## Check the result

- Three messages from one sender a minute apart show one header. A sixth minute gap starts a new header.
- Scroll up, then receive a message: the view does not move. Send one: it scrolls to the bottom.
- Load older messages: the message you were reading stays at the same screen position.
- Changing `scrollKey` jumps to the bottom without animation.
- With reduced motion on, scrolling to new messages is instant.

## Props

| Prop           | Type | Default |
| -------------- | ---- | ------- |
| `items`        | `FeedItem[]` | required |
| `scrollKey`    | `string` | none |
| `empty`        | `ReactNode` | none |
| `hasOlder`     | `boolean` | `false` |
| `loadingOlder` | `boolean` | `false` |
| `onLoadOlder`  | `() => void` | none |
| `locale`       | `string` | the browser's locale |

A `FeedItem` is either `{ kind: "message", id, sender, createdAt, text, body?, avatar?, delivery? }` or `{ kind: "system", id, createdAt, body }`. `createdAt` is an ISO string. Every other `<div>` prop except `onScroll` is passed through.

## Requirements

Tailwind's default `neutral`, `zinc`, `amber` and `red` palettes. Day labels compare against the viewer's current date, so server and client renders can differ around midnight; render the feed on the client. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from huddle's `MessageFeed`, which was dark-only and always used en-US. The light palette is new, and the locale is now a prop. The default avatar is a copy of `initials-avatar`'s small size, so the item installs on its own. The skeleton loader and huddle's `receipt` and `mention` styles were left out.
