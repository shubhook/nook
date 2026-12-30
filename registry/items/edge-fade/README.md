# Edge Fade

A row that scrolls sideways and fades out over 24px at an edge, but only while more content is hidden past it. The fade is a mask on the row, so it works on any background.

```bash
npx shadcn@latest add https://nook-showcase.vercel.app/r/edge-fade.json
```

```tsx
<EdgeFade><div className="flex gap-2">{tags.map((tag) => <Tag key={tag} />)}</div></EdgeFade>
```

## Integration prompt

> Use it for tab bars, chips and toolbars that overflow on phones. It hides the scrollbar, so the fade is the only sign of more content; keep the row short enough to swipe through. Put a background or border on a wrapper, since the mask fades those too.

## Check the result

- At the start only the far edge fades; at the end only the near one; when everything fits, neither does.
- Adding or removing items updates the fade without a scroll.
- The fade grows with the first 24px of scroll and never pops in.
- It works in right-to-left text.

## Props

| Prop | Type | Default |
| ---- | ---- | ------- |
| `children` | `ReactNode` | none |

Every `<div>` prop is passed to the scrolling element.

## Requirements

Tailwind v4. No colours of its own.

## Porting notes

Ported from etch's `EdgeFades` and its `useOverflowEdges` hook, which drew two gradients in the background's colour and faded them in over 150ms. This port uses one mask, so it needs no colour, and ties the fade's width to the scroll position.
