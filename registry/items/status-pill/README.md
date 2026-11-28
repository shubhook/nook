# Status Pill

A tinted chip with a coloured dot. You supply the label; `tone` picks the colour.

```bash
npx shadcn@latest add https://shubhook.github.io/nook/r/status-pill.json
```

```tsx
<StatusPill tone="warning">Building</StatusPill>
```

## Props

| Prop        | Type                                   | Default     |
| ----------- | -------------------------------------- | ----------- |
| `tone`      | `"success" \| "warning" \| "neutral"`  | `"success"` |
| `children`  | `ReactNode`, the label                 |             |
| `className` | merged with `cn`, so your classes win  |             |

Every other `<span>` prop is passed through. The rendered element carries `data-tone`.

## Requirements

Uses only Tailwind's default palette (`green`, `yellow`, `orange`, `zinc`), so no theme config is needed. The `dark:` classes follow whatever your project's `dark` variant is: the Tailwind v4 default is `prefers-color-scheme`, and projects that toggle a `.dark` class need `@custom-variant dark (&:is(.dark *));` in their CSS. Text colour is inherited from the parent for the `success` and `warning` tones.
