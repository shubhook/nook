# Theme Toggle

A 28px round icon button that toggles a `.dark` class on `<html>` and saves the choice to localStorage. It shows a moon in light mode and a sun in dark mode, and it stays in sync when anything else changes the class.

```bash
npx shadcn@latest add https://nook-shubhook.vercel.app/r/theme-toggle.json
```

```tsx
<ThemeToggle />
```

## Integration prompt

> Confirm the project uses class-based dark mode: `@custom-variant dark (&:is(.dark *));` in the CSS. Add an inline script to `<head>` that runs before paint and applies the saved theme, falling back to `prefers-color-scheme`:
>
> ```html
> <script>try{const t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch{}</script>
> ```
>
> Then render `<ThemeToggle />` in the header. If the project already uses next-themes or another theme provider, use that provider's toggle instead.

## Check the result

- Reload in dark mode: no light flash before the page paints.
- The button's label reads "Switch to light" in dark mode and "Switch to dark" in light mode.
- Toggling updates every `dark:` style on the page, and the choice survives a reload.

## Props

| Prop         | Type     | Default |
| ------------ | -------- | ------- |
| `storageKey` | `string` | `"theme"` |

Every other `<button>` prop except `onClick` is passed through.

## Requirements

Class-based dark mode: `@custom-variant dark (&:is(.dark *));` in your CSS, plus a pre-paint script that applies the saved class (see the integration prompt). The server render always shows the moon icon, so the icon can change on hydration. Tailwind's default `neutral` and `indigo` palettes.

## Porting notes

Ported from sleek-portfolio's `ThemeToggle`, which drew Lucide's `sun` and `moon` (ISC), inlined here. The storage write is now in a try block so blocked storage does not throw.
