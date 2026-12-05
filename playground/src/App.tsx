// Scratch page for install tests. src/components and src/lib hold what `shadcn add`
// wrote. Keep them tracked: Tailwind v4 skips gitignored files when scanning for classes.
// scripts/screenshots.ts captures every element listed in its EXAMPLES array, plus #pills, #quote
// and reading-progress.
import { useState } from "react";

import { ChatComposer } from "@/components/chat-composer";
import { CopyField } from "@/components/copy-field";
import { FillSlider } from "@/components/fill-slider";
import { InitialsAvatar } from "@/components/initials-avatar";
import { MessageFeed, type FeedItem } from "@/components/message-feed";
import { NumberField } from "@/components/number-field";
import { PostRow } from "@/components/post-row";
import { PullRequestRow } from "@/components/pull-request-row";
import { SegmentedControl } from "@/components/segmented-control";
import { SiteFooter } from "@/components/site-footer";
import { SwitchRow } from "@/components/switch-row";
import { TechList, TechRow } from "@/components/tech-stack";
import { ThemeToggle } from "@/components/theme-toggle";
import { ValueRows } from "@/components/value-rows";
import { WorkRow } from "@/components/work-row";
import { QuoteCard } from "@/components/quote-card";
import { ReadingProgress } from "@/components/reading-progress";
import { StatusPill } from "@/components/status-pill";

import { HeatGrid, type ContributionDay } from "@/components/heat-grid";
import { OffTheGridTiles } from "@/components/off-the-grid-tiles";
import { SectionLabel } from "@/components/section-label";

const tiles = [
  { label: "Watching", title: "Interstellar", image: "/media/interstellar.jpg", href: "/media/interstellar.jpg" },
  { label: "Reading", title: "Deep Work", image: "/media/deep-work.jpg", href: "/media/deep-work.jpg" },
  { label: "Playing", title: "Minecraft", image: "/media/minecraft-cover.jpg", href: "/media/minecraft-cover.jpg" },
];
const levels = [0, 1, 2, 3, 4] as const;
const weeks = Array.from({ length: 24 }, (_, week) =>
  Array.from({ length: 7 }, (_, day): ContributionDay => {
    const level = levels[(week * day + day) % levels.length];
    return { date: new Date(Date.UTC(2026, 5, 7 + week * 7 + day)).toISOString().slice(0, 10), count: level * 2, level };
  }),
);

const paragraphs = Array.from({ length: 40 }, (_, i) => i + 1);

// The doodle sleek-portfolio hardcoded, passed in as a prop.
const doodle = (
  <svg width="28" height="18" viewBox="0 0 28 18" fill="none" stroke="currentColor" strokeWidth="1.3">
    <path d="M4 11c2-5 6-7 10-6 3 .6 5 3 8 2 2-.4 3 1 3 2 0 3-4 6-10 6S3 14 4 11z" />
    <circle cx="10" cy="9" r="0.8" fill="currentColor" />
    <path d="M20 7c2-2 5-2 6 0" />
  </svg>
);

// Plain shapes stand in for brand icons, so the playground needs no icon package.
const glyph = (d: string) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d={d} /></svg>
);
const stack = [
  { name: "React", icon: glyph("M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 4a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z") },
  { name: "TypeScript", icon: glyph("M3 3h18v18H3z") },
  { name: "Tailwind CSS", icon: glyph("M2 15c3-6 7-6 10 0s7 6 10 0") },
  { name: "Bun", icon: glyph("M12 4c5 0 9 3.5 9 8s-4 8-9 8-9-3.5-9-8 4-8 9-8Z") },
  { name: "PostgreSQL", icon: glyph("M12 2 22 20H2Z") },
  { name: "Redis", icon: glyph("M4 8h16v3H4zM4 13h16v3H4z") },
  { name: "Docker", icon: glyph("M3 12h18l-2 7H5z") },
];
const social = [
  { label: "GitHub", href: "https://github.com", icon: glyph("M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z") },
  { label: "X", href: "https://x.com", icon: glyph("M4 4h4l12 16h-4ZM17 4h3L7 20H4Z") },
  { label: "Email", href: "mailto:hello@example.com", icon: glyph("M3 5h18v14H3z") },
];

// Fixed past dates, so day labels read as weekdays rather than "Today".
const at = (day: number, h: number, m: number) => new Date(2026, 10, day, h, m).toISOString();
const feed: FeedItem[] = [
  { kind: "system", id: "s1", createdAt: at(2, 9, 0), body: <><b>maya</b> joined #general</> },
  { kind: "message", id: "m1", sender: "maya", createdAt: at(2, 9, 1), text: "Morning! Is the deploy still on for today?" },
  { kind: "message", id: "m2", sender: "maya", createdAt: at(2, 9, 2), text: "I can take the migration if nobody has it." },
  { kind: "message", id: "m3", sender: "Ravi Kumar", createdAt: at(3, 14, 30), text: "Shipped. The new\nregistry is live." },
  { kind: "message", id: "m4", sender: "you", createdAt: at(3, 14, 31), text: "Nice, checking now.", delivery: "delivered",
    avatar: <InitialsAvatar name="you" tone={1} size="sm" /> },
  { kind: "message", id: "m5", sender: "you", createdAt: at(3, 14, 32), text: "Looks good from here.", delivery: "sending",
    avatar: <InitialsAvatar name="you" tone={1} size="sm" /> },
];

const subnet = [
  { label: "Network", value: "10.0.0.0/24" },
  { label: "Broadcast", value: "10.0.0.255" },
  { label: "Hosts", value: "254", noCopy: true, hint: "usable" },
  { label: "IPv6", value: "2001:0db8:85a3:0000:0000:8a2e:0370:7334" },
];

function EtchControls() {
  const [radius, setRadius] = useState(12);
  const [format, setFormat] = useState<"png" | "svg" | "pdf">("svg");
  const [lines, setLines] = useState(true);
  const [width, setWidth] = useState(1280);
  return (
    <div className="space-y-2 rounded-2xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
      <FillSlider label="Radius" value={radius} min={0} max={48} unit="px" onChange={setRadius} />
      <SegmentedControl label="Format" value={format} onChange={setFormat}
        options={[{ value: "png", label: "PNG" }, { value: "svg", label: "SVG" }, { value: "pdf", label: "PDF" }]} />
      <SwitchRow label="Show line numbers" checked={lines} onChange={setLines} />
      <SwitchRow label="Wrap long lines" checked={false} onChange={() => {}} />
      <NumberField aria-label="Width" value={width} min={1} max={8000} unit="px" onChange={setWidth} />
    </div>
  );
}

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
        <section>
          <div id="section-label"><SectionLabel title="Off the grid" count={tiles.length} /></div>
          <div id="off-the-grid-tiles"><OffTheGridTiles tiles={tiles} /></div>
        </section>
        <section id="heat-grid"><SectionLabel title="Activity" /><HeatGrid weeks={weeks} /></section>
        <section id="post-row">
          <PostRow href="#post-row" title="A tiny registry" description="Copying components into a project beats publishing a package." date="Nov 28, 2026" minutes={4} tags={["react", "tooling"]} />
          <PostRow href="#post-row" title="Notes on scroll anchoring" description="Keeping a chat still while history loads above it." />
        </section>
        <section id="pull-request-row">
          <PullRequestRow href="#pull-request-row" title="Fix the reading progress fade on Safari" status="merged" repo="shubhook/nook" number={12} date="Nov 2, 2026" avatar="/media/deep-work.jpg" />
          <PullRequestRow href="#pull-request-row" title="Add a container-query layout to value rows" status="open" repo="shubhook/etch" number={7} date="Dec 1, 2026" avatar={null} />
        </section>
        <section id="work-row">
          <WorkRow href="#work-row" org="Helm" subtitle="A Rust code editor for macOS" when="2026 – now" inDevelopment />
          <WorkRow href="#work-row" org="Huddle" subtitle="Team chat with delivery receipts" when="2025" />
        </section>
        <section id="tech-stack" className="space-y-3">
          <TechRow stack={stack} limit={5} />
          <TechList stack={stack.slice(0, 4)} />
        </section>
        <section id="avatars" className="flex items-center gap-2">
          <InitialsAvatar name="Ravi Kumar" />
          <InitialsAvatar name="maya" />
          <InitialsAvatar name="a.b_c" />
          <InitialsAvatar name="you" tone={1} />
          <InitialsAvatar name="bot" tone={5} />
          <InitialsAvatar name="Broken Image" src="data:image/png;base64,AAAA" />
          <InitialsAvatar name="photo" src="/media/interstellar.jpg" />
          <InitialsAvatar name="Ravi Kumar" size="sm" />
        </section>
        {/* Class-dark only: in system dark it shows the light-mode icon, so it is left out of parity. */}
        <section id="theme-toggle" className="p-1"><ThemeToggle /></section>
        <section id="copy-field" className="space-y-2">
          <CopyField value="https://huddle.app/join/8f3k2-q9x7m" />
          <CopyField value={null} />
        </section>
        <section id="chat" className="overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
          <MessageFeed items={feed} locale="en-US" className="h-80" />
          <ChatComposer placeholder="Message #general" onSend={() => false} className="px-3 pb-3" />
        </section>
        <section id="etch-controls"><EtchControls /></section>
        <section id="value-rows" className="rounded-2xl border border-zinc-200 dark:border-zinc-800">
          <ValueRows rows={subnet} />
        </section>
        <div id="site-footer">
          <SiteFooter copyright="© 2026 Nook. All rights reserved." links={social} />
        </div>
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
