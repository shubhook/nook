import { useState, type ReactNode } from "react";

import { BounceScroll } from "@/components/bounce-scroll";
import { ChatComposer } from "@/components/chat-composer";
import { ColorField } from "@/components/color-field";
import { CopyField } from "@/components/copy-field";
import { DropTarget } from "@/components/drop-target";
import { EdgeFade } from "@/components/edge-fade";
import { Engraving } from "@/components/engraving";
import { ExportMenu } from "@/components/export-menu";
import { FillSlider } from "@/components/fill-slider";
import { HistoryDialog } from "@/components/history-dialog";
import { InitialsAvatar } from "@/components/initials-avatar";
import { MessageFeed, type FeedItem } from "@/components/message-feed";
import { NumberField } from "@/components/number-field";
import { OffTheGridTiles } from "@/components/off-the-grid-tiles";
import { PostRow } from "@/components/post-row";
import { PullRequestRow } from "@/components/pull-request-row";
import { QuoteCard } from "@/components/quote-card";
import { ReadingProgress } from "@/components/reading-progress";
import { SectionLabel } from "@/components/section-label";
import { SelectMenu } from "@/components/select-menu";
import { SettingsPanel } from "@/components/settings-panel";
import { SiteFooter } from "@/components/site-footer";
import { StatusPill } from "@/components/status-pill";
import { SwatchList } from "@/components/swatch-list";
import { TechList } from "@/components/tech-stack";
import { TextPane } from "@/components/text-pane";
import { ToolIndex } from "@/components/tool-index";
import { ValueRows } from "@/components/value-rows";
import { WorkRow } from "@/components/work-row";

import registry from "../../registry/registry.json";
import { installCommand } from "./install";

const repository = "https://github.com/shubhook/nook";
const docs = (name: string) => `${repository}/tree/main/registry/items/${name}`;
const tiles = [
  { label: "Watching", title: "Interstellar", image: "/media/interstellar.jpg", href: "https://www.imdb.com/title/tt0816692/" },
  { label: "Reading", title: "Deep Work", image: "/media/deep-work.jpg", href: "https://calnewport.com/deep-work/" },
  { label: "Playing", title: "Minecraft", image: "/media/minecraft-cover.jpg", href: "https://www.minecraft.net/" },
];
const colors = [
  { value: "#f4efe6", name: "Paper" },
  { value: "#cdebd8", name: "Mint" },
  { value: "#2f6bff", name: "Cobalt" },
];
const stamp = "2026-11-02T09:00:00Z";
const messages: FeedItem[] = [
  { kind: "system", id: "joined", createdAt: stamp, body: "Maya joined #design" },
  { kind: "message", id: "one", sender: "Maya", createdAt: stamp, text: "I’ve added the new colors to the component." },
  { kind: "message", id: "two", sender: "Ravi Kumar", createdAt: stamp, text: "Looks good. I’ll try it on mobile." },
  { kind: "message", id: "three", sender: "Ravi Kumar", createdAt: stamp, text: "The focus ring looks good too.", delivery: "delivered" },
];
const tools = [
  { id: "json", title: "JSON formatter", group: "Text", keywords: "format validate" },
  { id: "diff", title: "Compare text", group: "Text", keywords: "changes diff" },
  { id: "crop", title: "Image crop", group: "Image", keywords: "trim ratio" },
];

function ChatDemo() {
  const [sent, setSent] = useState<FeedItem[]>([]);
  return (
    <>
      {sent.length > 0 && <MessageFeed items={sent} className="max-h-44" />}
      <ChatComposer placeholder="Message #design" maxLength={280} onSend={(text) => {
        setSent((old) => [...old, { kind: "message", id: String(old.length), sender: "You", text, createdAt: new Date().toISOString(), delivery: "delivered" }]);
      }} />
    </>
  );
}

function ColorDemo() {
  const [color, setColor] = useState("#2f6bffcc");
  return <ColorField aria-label="Color" value={color} onChange={setColor} />;
}

function DropDemo() {
  const [files, setFiles] = useState<File[]>([]);
  return (
    <DropTarget multiple paste={false} title="Drop files here" hint="Choose files or drag them into this box." onFiles={setFiles}
      className="min-h-36 rounded-xl border border-dashed border-neutral-300 dark:border-neutral-700">
      {files.length > 0 && (
        <div className="space-y-3 p-4 text-sm" aria-live="polite">
          <ul className="wrap-anywhere">{files.map((file, index) => <li key={index}>{file.name}</li>)}</ul>
          <button type="button" className="quiet-button" onClick={() => setFiles([])}>Clear files</button>
        </div>
      )}
    </DropTarget>
  );
}

function ExportDemo() {
  const [name, setName] = useState("nook");
  function download(extension: "txt" | "json") {
    const link = document.createElement("a");
    const content = extension === "json" ? JSON.stringify({ name: "Nook", type: "Component library" }, null, 2) : "Nook · Component library";
    link.href = `data:text/plain;charset=utf-8,${encodeURIComponent(content)}`;
    link.download = `${name.trim() || "nook"}.${extension}`;
    link.click();
  }
  return <ExportMenu name={name} onNameChange={setName} actions={[
    { id: "text", label: "Download text", onSelect: () => download("txt") },
    { id: "json", label: "Download JSON", onSelect: () => download("json") },
  ]} />;
}

function HistoryDemo() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("");
  const [items, setItems] = useState(() => [
    { id: "1", title: "Release notes", detail: "Markdown", createdAt: Date.now() - 5 * 60_000 },
    { id: "2", title: "Nook wordmark", detail: "SVG", createdAt: Date.now() - 26 * 3600_000 },
  ]);
  return (
    <>
      <button type="button" className="quiet-button" onClick={() => setOpen(true)}>Open history</button>
      <output className="ml-3 text-sm">{selected}</output>
      <HistoryDialog open={open} onClose={() => setOpen(false)} items={items}
        onSelect={(item) => { setSelected(item.title); setOpen(false); }}
        onDelete={(item) => setItems((all) => all.filter(({ id }) => id !== item.id))}
        footer="Changes apply to this demo." />
    </>
  );
}

function NumberDemo() {
  const [width, setWidth] = useState(1280);
  return <NumberField aria-label="Width" value={width} min={1} max={8000} unit="px" onChange={setWidth} />;
}

function SelectDemo() {
  const [language, setLanguage] = useState("ts");
  return <SelectMenu aria-label="Language" value={language} onChange={setLanguage} options={[
    { value: "ts", label: "TypeScript" },
    { value: "py", label: "Python" },
    { value: "rs", label: "Rust" },
  ]} />;
}

function SettingsDemo() {
  const [color, setColor] = useState(colors[0].value);
  const [padding, setPadding] = useState(24);
  return <SettingsPanel label="Settings" className="h-56 w-full max-w-72" sections={[
    { id: "background", title: "Background", tab: "Frame", content: <SwatchList label="Background" value={color} onChange={setColor} options={colors} /> },
    { id: "padding", title: "Padding", tab: "Card", content: <FillSlider label="Padding" value={padding} min={0} max={64} unit="px" onChange={setPadding} /> },
  ]} />;
}

function SwatchDemo() {
  const [color, setColor] = useState(colors[1].value);
  return (
    <>
      <div className="mb-3 h-14 rounded-lg border border-black/10" style={{ background: color }} />
      <SwatchList label="Palette" value={color} onChange={setColor} options={colors} />
    </>
  );
}

function TextDemo() {
  const [text, setText] = useState('{\n  "name": "nook",\n  "type": "component library"\n}');
  return <TextPane label="Input" value={text} onChange={setText} wrap className="h-40" />;
}

function ToolDemo() {
  const [selected, setSelected] = useState("");
  return (
    <>
      <ToolIndex items={tools} current={selected} onSelect={(tool) => setSelected(tool.id)} placeholder="Search tools" />
      <output className="text-sm">{tools.find((tool) => tool.id === selected)?.title}</output>
    </>
  );
}

const stack = [
  { name: "React", icon: <span aria-hidden="true">⚛</span> },
  { name: "TypeScript", icon: <span aria-hidden="true">TS</span> },
  { name: "Tailwind CSS", icon: <span aria-hidden="true">≈</span> },
];

const demos: Record<string, ReactNode> = {
  "bounce-scroll": <BounceScroll tabIndex={0} aria-label="Scrollable notebook"
    className="h-36 rounded-xl border border-neutral-200 dark:border-neutral-800" contentClassName="space-y-1 px-4 py-3 text-sm leading-7">
      {["Start a sketch", "Pick a typeface", "Set the line height", "Try the dense layout", "Check the empty state", "Open the mobile preview", "Tab through the form", "Save the notes"].map((entry) => <p key={entry}>{entry}</p>)}
    </BounceScroll>,
  "chat-composer": <ChatDemo />,
  "color-field": <ColorDemo />,
  "drop-target": <DropDemo />,
  "edge-fade": <EdgeFade tabIndex={0} aria-label="Scrollable paint colors" className="max-w-72">
    <div className="flex gap-2">
      {["Frost", "Paper", "Sand", "Mint", "Lilac", "Rose", "Cobalt", "Slate", "Ink"].map((color) => (
        <span key={color} className="rounded-lg border border-neutral-200 px-3 py-1.5 text-sm dark:border-neutral-800">{color}</span>
      ))}
    </div>
  </EdgeFade>,
  "engraving": <Engraving shape="window" className="h-48 w-full" fallback="This demo needs WebGL 2." />,
  "export-menu": <ExportDemo />,
  "history-dialog": <HistoryDemo />,
  "initials-avatar": <div className="flex flex-wrap items-center gap-3">
    <InitialsAvatar name="Ravi Kumar" /><InitialsAvatar name="Maya Chen" tone={1} />
    <InitialsAvatar name="Priya" tone={5} /><InitialsAvatar name="Maya Chen" size="sm" />
  </div>,
  "message-feed": <MessageFeed items={messages} className="max-h-72" />,
  "number-field": <NumberDemo />,
  "off-the-grid-tiles": <OffTheGridTiles tiles={tiles} />,
  "post-row": <PostRow href={docs("post-row")} title="A tiny registry" description="Copying components into a project." date="Nov 28, 2026" minutes={4} tags={["react", "tooling"]} />,
  "pull-request-row": <PullRequestRow href={`${repository}/pull/4`} title="Bring Etch controls to the registry" status="merged" repo="shubhook/nook" number={4} date="Dec 2026" />,
  "quote-card": <QuoteCard quote="Give a small interaction the same attention you give the whole page." attribution="Nook design notes" />,
  "reading-progress": <a href="#reading-sample" className="quiet-button inline-flex items-center">Open the reading sample ↓</a>,
  "section-label": <SectionLabel title="Selected work" count={3} link={{ href: "#work-row", label: "View work" }} />,
  "select-menu": <SelectDemo />,
  "settings-panel": <SettingsDemo />,
  "site-footer": <SiteFooter copyright="© Nook" links={[
    { label: "GitHub", href: repository, icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m9 6-6 6 6 6m6-12 6 6-6 6" /></svg> },
  ]} />,
  "status-pill": <div className="flex flex-wrap gap-2"><StatusPill>Live</StatusPill><StatusPill tone="warning">Building</StatusPill><StatusPill tone="neutral">Archived</StatusPill></div>,
  "swatch-list": <SwatchDemo />,
  "tech-stack": <TechList stack={stack} />,
  "text-pane": <TextDemo />,
  "tool-index": <ToolDemo />,
  "value-rows": <ValueRows rows={[
    { label: "Network", value: "10.0.0.0/24" },
    { label: "Broadcast", value: "10.0.0.255" },
    { label: "Hosts", value: "254", noCopy: true, hint: "usable" },
  ]} />,
  "work-row": <WorkRow href={repository} org="Nook" subtitle="A React component library" when="2026" inDevelopment />,
};

function ReadingSample() {
  return (
    <>
      <article id="reading-sample" className="reading-sample" tabIndex={-1}>
        <h3>Working with small components</h3>
        <p>Try a demo with its keyboard controls first. Checking how focus moves through a component often tells you more than its default appearance can.</p>
        <p>Install the pieces you need with shadcn. The command brings the source into your project, so you can read it alongside the rest of your interface.</p>
        <p>Start by passing in your own content. A long label or an empty result can change the shape of a component as much as a new border or color.</p>
        <p>Try it in the place it will live. A control that feels comfortable on a wide panel may need room to breathe on a phone.</p>
        <p>Keep the component guide handy. It describes the small behaviors worth carrying over, including where focus lands when you close a menu and what a copy button does after it succeeds.</p>
        <p><a href="#reading-progress">Back to Reading Progress ↑</a></p>
      </article>
      <ReadingProgress selector="#reading-sample" fadeClassName="from-[#fafbfc] dark:from-[#0d0d12]" />
    </>
  );
}

export function Catalog() {
  return (
    <section id="components" className="catalog" aria-labelledby="catalog-title">
      <header>
        <h2 id="catalog-title" className="scene-title">Components</h2>
        <p>Try the components in your browser and install the source with shadcn.</p>
      </header>
      <nav className="component-index" aria-label="Component index">
        {registry.items.map(({ name, title }) => <a key={name} href={`#${name}`}>{title}</a>)}
      </nav>
      <div className="catalog-grid">
        {registry.items.filter(({ name }) => name in demos).map(({ name, title, description }) => (
          <section key={name} id={name} className="catalog-item" aria-labelledby={`${name}-title`}>
            <header>
              <h3 id={`${name}-title`}>{title}</h3>
              <p>{description}</p>
            </header>
            <div className="catalog-demo">{demos[name]}</div>
            <CopyField value={installCommand(name)} className="catalog-command" aria-label={`Install ${title}`} />
          </section>
        ))}
      </div>
      <ReadingSample />
    </section>
  );
}
