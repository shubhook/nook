# Reading Progress

A pill fixed to the bottom of the screen showing how far the reader is through an article. It fades in once the article's top scrolls past the top of the screen, and text passing under it blurs and fades into the page.

```bash
npx shadcn@latest add https://nook-showcase.vercel.app/r/reading-progress.json
```

```tsx
<ReadingProgress selector="#post" fadeClassName="from-stone-50 dark:from-stone-950" />
```

## Integration prompt

> Add Nook’s reading progress pill to the article page. Identify the element containing the article body and give it a stable selector. Confirm the page scrolls in the browser window because the component listens to window scroll events. Install the registry item and render it once with that selector. Match the fade to the actual page surface in both themes. Scroll the finished page and check the behavior below.

## Expected behavior

- Keep the pill fixed at bottom center, with the percentage and bar over a fade. Links beneath the band must still accept clicks.
- On a long article, the pill appears after its top passes the viewport top. Progress reaches 100% when its bottom reaches the viewport bottom. The pill disappears when the article bottom reaches the viewport midpoint.
- Scroll backward and verify that both the fill and percentage decrease. While visible, the named progress bar should expose the same percentage to assistive technology.
- Check the page before the article and on initial mount with a missing selector. In both cases the pill should be invisible and hidden from assistive technology.
- Try light and dark mode for a visible seam along the fade. With reduced motion enabled, visibility changes should have no transition.

See the [playground example](../../../playground/src/App.tsx) for a runnable integration.

## Props

| Prop            | Type     | Default              |
| --------------- | -------- | -------------------- |
| `selector`      | `string` | `".article"`         |
| `label`         | `string` | `"Reading progress"` |
| `className`     | `string` | classes for the fixed band |
| `fadeClassName` | `string` | classes for the fade; set `from-*` to your page background |

## Requirements

Tailwind v4.1 or later, for the `mask-t-from-*` utility. Set the fade colour to your page background with `fadeClassName` (for example `from-stone-50 dark:from-stone-950`); the default is `from-white dark:from-neutral-950`, and any other page colour shows as a light or dark band. Bottom safe-area padding only applies when your viewport meta includes `viewport-fit=cover`. The bar stays hidden if nothing matches `selector`. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from sleek-portfolio, where the band was a `::before` with a 10-stop `color-mix` gradient and a 7-stop mask. Here both are two-stop Tailwind ramps: the fade is solid to 14% then linear to transparent, and the mask is opaque to 30% then linear to transparent. The original curves were close to linear, so the largest difference is 6.4% alpha (mean 2%). For an exact copy of the original mask, swap `mask-t-from-30%` for `mask-[linear-gradient(to_top,#000_30%,rgb(0_0_0/.85)_45%,rgb(0_0_0/.6)_60%,rgb(0_0_0/.35)_75%,rgb(0_0_0/.12)_88%,transparent)]`.
