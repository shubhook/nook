# Section Label

Give a section a heading, item count and an optional link.

```bash
npx shadcn@latest add https://nook-shubhook.vercel.app/r/section-label.json
```

```tsx
<SectionLabel title="Work" count={jobs.length} link={{ href: "/work", label: "All work" }} />
```

## Integration prompt

Use the section title and derive the count from the displayed collection. Omit link when there is no destination. Set link.external to open an external destination in a new tab.

## Check the result

Verify zero renders as 00, an omitted count has no slash, and the link works with a keyboard.

## Requirements

React and Tailwind CSS v4. For a private checkout, use the [local registry](../../../README.md#components).
