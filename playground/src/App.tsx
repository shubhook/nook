// Scratch page for install tests. src/components and src/lib hold what `shadcn add`
// wrote. Keep them tracked: Tailwind v4 skips gitignored files when scanning for classes.
// scripts/screenshots.ts captures the #pills, #quote and reading-progress elements.
import { QuoteCard } from "@/components/quote-card";
import { ReadingProgress } from "@/components/reading-progress";
import { StatusPill } from "@/components/status-pill";

const paragraphs = Array.from({ length: 40 }, (_, i) => i + 1);

// The doodle sleek-portfolio hardcoded, passed in as a prop.
const doodle = (
  <svg width="28" height="18" viewBox="0 0 28 18" fill="none" stroke="currentColor" strokeWidth="1.3">
    <path d="M4 11c2-5 6-7 10-6 3 .6 5 3 8 2 2-.4 3 1 3 2 0 3-4 6-10 6S3 14 4 11z" />
    <circle cx="10" cy="9" r="0.8" fill="currentColor" />
    <path d="M20 7c2-2 5-2 6 0" />
  </svg>
);

export const QUOTE =
  "The layout can still be tight. The buttons can still be good. The sentences have to come from a person who has actually been in the room.";

export function App() {
  return (
    <div className="min-h-screen bg-white text-neutral-950 dark:bg-neutral-950 dark:text-neutral-50">
      <main className="mx-auto max-w-xl space-y-6 p-8">
        <h1 className="text-lg font-semibold">Nook playground</h1>
        <section id="pills" className="flex flex-wrap gap-2 p-2">
          <StatusPill>Live</StatusPill>
          <StatusPill tone="warning">Building</StatusPill>
          <StatusPill tone="neutral">Archived</StatusPill>
          <StatusPill tone="success" className="px-4" title="override check">
            Custom padding
          </StatusPill>
        </section>
        <section id="quote" className="space-y-6">
          <QuoteCard quote={QUOTE} attribution="a note to myself" doodle={doodle} />
        </section>
        <article className="article space-y-4 pt-[50vh]">
          {paragraphs.map((n) => (
            <p key={n}>
              Paragraph {n}. Text under the bottom band should blur and fade into the page before it
              reaches the pill.
            </p>
          ))}
        </article>
        <ReadingProgress />
      </main>
    </div>
  );
}
