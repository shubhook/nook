# Pull Request Row

One pull request in an open-source contributions list: an Octicons status icon (violet for merged, green for open), the linked title, the repo owner's avatar with the repo and PR number, and "Merged" or "Opened" with a date on the right. Below 640px the date moves under the repo line.

```bash
npx shadcn@latest add https://nook-showcase.vercel.app/r/pull-request-row.json
```

```tsx
<PullRequestRow href="https://github.com/oven-sh/bun/pull/1" title="Fix a typo" status="merged" repo="oven-sh/bun" number={1} date="Nov 2, 2026" />
```

## Integration prompt

> Fetch the pull requests in the host app (GitHub search API: `is:pr author:<handle>`), map each to `status`, `repo` as "owner/name", `number`, and a formatted date. Render the rows as siblings in one wrapper. If the fetch fails, show a line linking to the GitHub search page instead of an empty list. If the user has no pull requests, render nothing.

## Check the result

- The status icon has an accessible name ("Merged pull request" or "Open pull request").
- Title and repo open GitHub in a new tab. A title with a long unbroken token wraps inside the column.
- At 375px the date sits under the repo line, aligned with the title.
- With `avatar={null}` no image request goes out.

## Props

| Prop     | Type                  | Default |
| -------- | --------------------- | ------- |
| `href`   | `string`              | required |
| `title`  | `ReactNode`           | required |
| `status` | `"merged" \| "open"` | required |
| `repo`   | `string`              | required, "owner/name" |
| `number` | `number`              | required |
| `date`   | `ReactNode`           | required |
| `avatar` | `string \| null`     | `https://avatars.githubusercontent.com/<owner>?size=40` |

Every other `<div>` prop is passed through.

## Requirements

Tailwind's default `neutral`, `violet`, `green` and `indigo` palettes. The default avatar loads from `avatars.githubusercontent.com`, so allow that host in your CSP. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from sleek-portfolio's `OpenSource` section, which fetched inside an async server component and drew icons with `@primer/octicons-react` and the avatar with `next/image`. The icons are Octicons' `git-merge-16` and `git-pull-request-16` paths (MIT) inlined. GitHub's merged `#8250df` and open `#1a7f37` map to `violet-500` and `green-700`; the dark pair maps to `violet-400` and `green-500` (largest OKLab gap 0.061).
