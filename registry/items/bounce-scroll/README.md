# Bounce Scroll

A vertical scroll area that stretches up to 56px when a wheel or trackpad scrolls past its top or bottom, then eases back once without wobbling. Touch screens keep their own native bounce.

```bash
npx shadcn@latest add https://nook-shubhook.vercel.app/r/bounce-scroll.json
```

```tsx
<BounceScroll className="h-80" contentClassName="p-4">{rows}</BounceScroll>
```

## Integration prompt

> Use it for a list or panel that scrolls inside the page, such as a dialog body or sidebar. Give it a fixed or flexed height. Put padding in `contentClassName` so it moves with the content. It stops the scroll from passing to the page, so don't use it for content in the middle of a long article.

## Check the result

- Scrolling hard past the end stretches the content, and it settles back in under a second with no oscillation.
- Holding a scroll at the edge settles at a steady stretch.
- With reduced motion on, the edge is hard.
- Pinch zoom and sideways scrolling don't trigger it.

## Props

| Prop | Type | Default |
| ---- | ---- | ------- |
| `contentClassName` | `string` | none |

Every other `<div>` prop is passed to the scrolling element.

## Requirements

Tailwind v4. No colours of its own.

## Porting notes

Ported from etch's `BounceScroll` with the same spring constants. etch moved the content with a `motion` value; this port writes the transform itself, so it has no dependencies.
