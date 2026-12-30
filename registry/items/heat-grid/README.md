# Heat Grid

Display weekly contribution activity as a calendar heatmap.

```bash
npx shadcn@latest add https://nook-shubhook.vercel.app/r/heat-grid.json
```

```tsx
<HeatGrid weeks={[[{ date: "2026-11-29", count: 4, level: 2 }]]} />
```

## Integration prompt

Group days by Sunday-based UTC week, oldest week first. Supply YYYY-MM-DD dates, counts and intensity levels from 0 through 4. Fetch activity in the host app.

Pass `onDayChange` to show day details outside the grid. This makes the calendar horizontally scrollable. Visitors can point at a day, tap it, or focus the grid and use the arrow keys.

## Check the result

Check partial weeks align by weekday, hover labels match counts, and the newest weeks stay visible on a narrow screen. An empty array renders nothing.

## Requirements

React and Tailwind CSS v4. For a private checkout, use the [local registry](../../../README.md#components).
