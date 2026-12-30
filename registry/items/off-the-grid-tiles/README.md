# Off the Grid Tiles

Show what I am watching, reading and playing in a linked media bento.

```bash
npx shadcn@latest add https://nook-shubhook.vercel.app/r/off-the-grid-tiles.json
```

```tsx
<OffTheGridTiles tiles={[{ title: "Deep Work", label: "Reading", image: "/covers/deep-work.jpg", href: "/books/deep-work" }]} />
```

## Integration prompt

Supply an ordered array with unique destinations and host-owned images. Put the featured tile first, followed by up to two portrait covers for the portfolio layout. Use note for optional secondary copy.

## Check the result

Check the wide tile above the covers on a narrow screen, keyboard navigation, image loading and reduced motion. An empty array renders nothing.

## Requirements

React and Tailwind CSS v4. For a private checkout, use the [local registry](../../../README.md#components).
