# Post Row

One blog post in a list: title, a one-line summary, and an optional meta line with the date, reading time and tags. The whole row is one link, and the title underlines on hover. Stacked rows share hairline borders, with a closing border under the last one.

```bash
npx shadcn@latest add https://nook-shubhook.vercel.app/r/post-row.json
```

```tsx
<PostRow href="/blog/tiny-registry" title="A tiny registry" description="Copying components beats publishing them." date="Nov 28, 2026" minutes={4} tags={["react"]} />
```

## Integration prompt

> Render one `PostRow` per post inside a plain wrapper, with no gap between rows. Format the date in the host app and pass it as a string. Pass `date`, `minutes` and `tags` only on index pages that need the meta line. On a "next post" teaser, pass only the title and summary. Use the router's link component by wrapping the row's content, or keep the plain anchor.

## Check the result

- Rows stack with one 1px border between each pair and one under the last. No doubled borders.
- Hovering anywhere in a row underlines the title. Keyboard focus draws an outline around the whole row.
- A long title wraps without pushing the meta line out of the column. At 320px the tags wrap onto a second line.

## Props

| Prop          | Type                | Default |
| ------------- | ------------------- | ------- |
| `href`        | `string`            | required |
| `title`       | `ReactNode`         | required |
| `description` | `ReactNode`         | none |
| `date`        | `ReactNode`         | none; shown with a calendar icon |
| `minutes`     | `number`            | none; shown as "N min" |
| `tags`        | `string[]`          | `[]`; shown as `#tag` chips |

Every other `<a>` prop is passed through.

## Requirements

Tailwind's default `neutral` and `indigo` palettes. The closing border uses `last-of-type`, so keep rows as siblings inside one wrapper with no other `<a>` after them. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from sleek-portfolio's `PostRow`, which read a `PostMeta` object and used `next-view-transitions`' `Link`. The calendar is Lucide's `calendar` (ISC) inlined. The reading time inherited 16px body text in the original. Here it matches the 13px date beside it.
