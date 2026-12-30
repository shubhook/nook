# Site Footer

A page footer with a top border: a muted copyright line on the left and a row of 32px square icon links on the right. Below 640px the icons go first and the copyright line moves under them.

```bash
npx shadcn@latest add https://nook-shubhook.vercel.app/r/site-footer.json
```

```tsx
<SiteFooter copyright="© 2026 Ada Lovelace. All rights reserved." links={[{ label: "GitHub", href: "https://github.com/ada", icon: <GitHubIcon /> }]} />
```

## Integration prompt

> Render the footer once, after the page content, inside the same max-width column. Pass the site owner's links with a 15px `currentColor` icon each and a plain-text label, which becomes the accessible name and tooltip. Use a `mailto:` href for email. Compute the year in the host app.

## Check the result

- Each icon link has an accessible name and a tooltip. External links open in a new tab, `mailto:` links do not.
- Hover darkens the icon and its border. Keyboard focus shows an outline.
- At 320px the copyright fits on one line (it drops to 13px below 360px).

## Props

| Prop        | Type | Default |
| ----------- | ---- | ------- |
| `copyright` | `ReactNode` | required |
| `links`     | `{ label: string; href: string; icon: ReactNode; external?: boolean }[]` | required; `external` defaults to true for http(s) |

Every other `<footer>` prop is passed through.

## Requirements

Tailwind's default `neutral` and `indigo` palettes. The `dark:` classes follow your project's `dark` variant (`prefers-color-scheme` by default; add `@custom-variant dark (&:is(.dark *));` for a `.dark` class).

## Porting notes

Ported from sleek-portfolio's `SiteFooter`, which read links from a site config. The icon tint was `color-mix(var(--ink) 3%)`, here `neutral-950/[0.03]`; the hover border mixed 20% ink into the line colour, here `neutral-300` and `neutral-600`.
