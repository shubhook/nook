# Work Row

One job or project in a work list: the name in bold, a role line under it, and dates on the right. Pass `inDevelopment` to put a small amber anvil after the name. The whole row is one link, and the name underlines on hover.

```bash
npx shadcn@latest add https://nook-shubhook.vercel.app/r/work-row.json
```

```tsx
<WorkRow href="https://helm.dev" org="Helm" subtitle="A Rust code editor for macOS" when="2026 – now" inDevelopment />
```

## Integration prompt

> Render one `WorkRow` per entry as siblings in one wrapper. Link each row to the live site, or to the code when there is no live site. Use `inDevelopment` only for unreleased work. Keep `when` short so it stays on one line at 320px.

## Check the result

- Rows share 1px borders, with one under the last row.
- The anvil has the accessible name "In development" and a native tooltip.
- A long `subtitle` wraps under the name while the dates stay on one line on the right.

## Props

| Prop            | Type        | Default |
| --------------- | ----------- | ------- |
| `href`          | `string`    | required |
| `org`           | `ReactNode` | required |
| `subtitle`      | `ReactNode` | required |
| `when`          | `ReactNode` | required |
| `inDevelopment` | `boolean`   | `false` |

Every other `<a>` prop is passed through, so add `target="_blank" rel="noreferrer"` for external links.

## Requirements

Tailwind's default `neutral`, `yellow`, `orange` and `indigo` palettes. Keep rows as siblings in one wrapper so `last-of-type` draws the closing border. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from the Work section of sleek-portfolio's home page. The anvil is Material Design Icons' `anvil` (Apache 2.0). Its `--warn` colours use the same matches as `status-pill`'s warning tone: `yellow-700` and `orange-300`. The role prop is named `subtitle` because `role` is the anchor's ARIA attribute.
