# Status Pill

A tinted chip with a coloured dot. You supply the label; `tone` picks the colour.

```bash
npx shadcn@latest add https://nook-shubhook.vercel.app/r/status-pill.json
```

```tsx
<StatusPill tone="warning">Building</StatusPill>
```

## Integration prompt

> Find the state field and its user-facing labels in the target app. Render one pill using the actual label and map each supported state to an explicit tone. Keep the text meaningful when the dot color is unavailable.

## Check the result

Render each supported state in both themes. Verify the displayed label follows the state and stays legible against the tinted background, including where the parent sets the text color.

## Props

| Prop        | Type                                   | Default     |
| ----------- | -------------------------------------- | ----------- |
| `tone`      | `"success" \| "warning" \| "neutral"`  | `"success"` |
| `children`  | `ReactNode`, the label                 |             |
| `className` | merged with `cn`, so your classes win  |             |

Every other `<span>` prop is passed through. The rendered element carries `data-tone`.

## Requirements

Uses only Tailwind's default palette (`green`, `yellow`, `orange`, `zinc`), so no theme config is needed. The `dark:` classes follow whatever your project's `dark` variant is: the Tailwind v4 default is `prefers-color-scheme`, and projects that toggle a `.dark` class need `@custom-variant dark (&:is(.dark *));` in their CSS. Text colour is inherited from the parent for the `success` and `warning` tones.
