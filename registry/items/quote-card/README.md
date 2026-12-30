# Quote Card

A bordered card holding a short centred quote in italics, with a large quote mark in the top-left corner. The attribution and the corner doodle are optional.

```bash
npx shadcn@latest add https://nook-showcase.vercel.app/r/quote-card.json
```

```tsx
<QuoteCard quote="Make it work, then make it right." attribution="Kent Beck" doodle={<StarIcon />} />
```

## Integration prompt

> Use the supplied quotation and attribution. Omit the attribution when the source provides none. Pass a doodle only when the design calls for one, and size it explicitly. Set the surrounding spacing where the card is placed.

## Check the result

Check the longest real quote at the narrowest supported width. Confirm the corner art clears the text, the attribution appears only when supplied, and the quotation remains readable in both themes.

## Props

| Prop          | Type        | Default |
| ------------- | ----------- | ------- |
| `quote`       | `ReactNode` | required |
| `attribution` | `ReactNode` | none |
| `doodle`      | `ReactNode` | none; rendered top-right, `aria-hidden`, coloured with `currentColor` |
| `mark`        | `ReactNode` | `"` |
| `className`   | `string`    | merged with `cn`; use it for outer spacing such as `mt-10` |

Every other `<figure>` prop is passed through. The quote renders as `<blockquote><p>`, the attribution as `<figcaption>`.

## Requirements

Uses only Tailwind's default `neutral` palette, so no theme config is needed. The quote mark uses Georgia with a `serif` fallback, set as an arbitrary font family; it is not Tailwind's `font-serif`, which resolves to New York on macOS. The doodle is not sized for you, so give your SVG its own `width` and `height` (the original used 28×18) and draw it with `currentColor`. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from sleek-portfolio's `QuoteCard`, which hardcoded its quote, attribution and doodle. The colours are the closest `neutral` shades by OKLab distance (`bun run --cwd registry match-color`). The largest gap is 0.028, for the dark-mode quote text. The original's `margin-top: 40px` was page layout, so it is not part of the component.
