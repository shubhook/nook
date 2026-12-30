# Initials Avatar

A coloured tile with someone's two-letter initials and white text. When `src` loads, the photo replaces the initials; if it fails, the initials stay. The colour comes from a hash of the name, so the same person always gets the same tone.

```bash
npx shadcn@latest add https://nook-shubhook.vercel.app/r/initials-avatar.json
```

```tsx
<InitialsAvatar name="Ravi Kumar" />
<InitialsAvatar name="maya" size="sm" src={user.avatarUrl} />
```

## Integration prompt

> Use `size="md"` (32px rounded square) in lists and headers, and `size="sm"` (22px circle) inline beside a name. Always render the person's name as text next to the avatar, because the avatar is `aria-hidden`. Pass `tone={1}` for the signed-in user and `tone={5}` for bots or system users. The `initials` and `toneFor` helpers are exported for reuse.

## Check the result

- "ravi kumar" shows RK, "maya" shows MA, "a.b_c" shows AC, and an empty name shows "?".
- A broken `src` falls back to initials with no broken-image icon. A later valid `src` shows the photo.
- The same name gets the same colour on every render.

## Props

| Prop   | Type                    | Default |
| ------ | ----------------------- | ------- |
| `name` | `string`                | required |
| `src`  | `string`                | none |
| `tone` | `1 \| 2 \| 3 \| 4 \| 5` | picked from the name (2 to 4) |
| `size` | `"md" \| "sm"`         | `"md"` |

Every other `<span>` prop except `children` is passed through.

## Requirements

No theme setup. The five tones are fixed hex values (`#3b5bdb`, `#b4552d`, `#2f8f5b`, `#8e44ad`, `#3d3d42`) with white text, and they read the same on light and dark pages.

## Porting notes

Ported from huddle's `Avatar` and its `initials` and `toneFor` helpers. The tones stay as the original hex values because the nearest Tailwind colours are visibly different (OKLab gaps from 0.034 to 0.089).
