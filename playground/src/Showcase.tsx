import { useEffect, useRef, useState, type ReactNode } from "react";

import { CopyField } from "@/components/copy-field";
import { FillSlider } from "@/components/fill-slider";
import { HeatGrid, type ContributionDay } from "@/components/heat-grid";
import { SegmentedControl } from "@/components/segmented-control";
import { SwitchRow } from "@/components/switch-row";
import { ThemeToggle } from "@/components/theme-toggle";

import { Catalog } from "./Catalog";
import { installCommand, InstallButton } from "./install";

const github = "https://github.com/shubhook/nook";
const themeKey = "nook-theme";

function Mark() {
  return (
    <svg viewBox="0 0 16 16" width="1em" height="1em" fill="currentColor" aria-hidden="true">
      <path d="M0 0H8A8 8 0 0 1 16 8V16H11V8A3 3 0 0 0 5 8V16H0Z" />
    </svg>
  );
}

function Wordmark() {
  return (
    <svg viewBox="0 0 285.83 99.83" fill="currentColor" aria-hidden="true">
      <path d="M0 98.83V29.47H16.73V45.79H17.23V98.83ZM48.73 98.83V55.04Q48.73 48.6 45.47 45.38Q42.21 42.16 35.9 42.16Q30.46 42.16 26.23 44.61Q21.99 47.06 19.61 51.37Q17.23 55.67 17.23 61.48L15.46 44.84Q18.9 37.18 25.73 32.64Q32.55 28.11 42.07 28.11Q53.4 28.11 59.68 34.48Q65.96 40.85 65.96 51.46V98.83ZM219.96 98.83V0H237.19V98.83ZM264.7 98.83 233.2 62.79 263.8 29.47H284.47L249.16 65.92L250.02 59.53L285.83 98.83Z" />
      <rect x="79.96" y="27.83" width="126" height="72" rx="36" />
      <circle className="wordmark-knob" cx="169.96" cy="63.83" r="23.5" />
    </svg>
  );
}

function Title({ first, last, id }: { first: string; last: string; id: string }) {
  return <h2 className="scene-title" id={id}>{first} <em>{last}</em></h2>;
}

function Scene({ name, title, night, children }: {
  name: string;
  title: string;
  night?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={name} aria-labelledby={`${name}-title`} className={`scene scene-${name}${night ? " showcase-night" : ""}`}>
      <a className="scene-mark" href="#top" aria-label="Back to Nook home"><Mark /></a>
      {children}
      {name !== "copy-field" && <InstallButton name={name} title={title} />}
    </section>
  );
}

function Hero() {
  const [on, setOn] = useState(true);
  return (
    <section id="top" className="hero" aria-labelledby="home-title">
      <header className="home-header">
        <a href="#top" aria-label="Nook home"><Mark /></a>
        <nav aria-label="Main navigation">
          <a href="#components">Components</a>
          <a href={github}>GitHub</a>
          <ThemeToggle storageKey={themeKey} className="size-9" />
        </nav>
      </header>
      <h1 id="home-title" className="sr-only">Nook, a React component library</h1>
      <div className="hero-center">
        <button className="hero-wordmark" type="button" role="switch" aria-checked={on} aria-label="Nook wordmark" onClick={() => setOn(!on)}>
          <Wordmark />
        </button>
      </div>
      <div className="hero-specimens" aria-hidden="true">
        <div className="specimen-inverse"><Wordmark /></div>
        <div className="specimen-words"><Wordmark /><Wordmark /></div>
        <div className="specimen-marks"><Mark /><Mark /><Mark /></div>
      </div>
    </section>
  );
}

function ClickHint() {
  return (
    <span className="click-hint" aria-hidden="true">
      <svg viewBox="0 0 50 24" width="50" height="24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M47 8C33 17 21 17 4 12m0 0 12-7M4 12l10 9" />
      </svg>
      Click this
    </span>
  );
}

function Cards() {
  const [selected, setSelected] = useState<number | null>(null);
  const [radii, setRadii] = useState([20, 20]);
  const cardButtons = useRef<(HTMLButtonElement | null)[]>([]);

  return (
    <Scene name="fill-slider" title="Fill slider">
      <div className="scene-split cards-split" data-open={selected !== null} onKeyDown={(event) => {
        if (event.key !== "Escape" || selected === null) return;
        cardButtons.current[selected]?.focus();
        setSelected(null);
      }}>
        <div className="cards">
          <button className="bank-card card-ink" type="button" aria-label="Dark card, edit its corners"
            aria-expanded={selected === 0} aria-controls="radius-panel" style={{ borderRadius: radii[0] }}
            ref={(button) => { cardButtons.current[0] = button; }} onClick={() => setSelected(0)}>
            <Wordmark />
          </button>
          <button className="bank-card card-frost" type="button" aria-label="Frosted card, edit its corners"
            aria-expanded={selected === 1} aria-controls="radius-panel" style={{ borderRadius: radii[1] }}
            ref={(button) => { cardButtons.current[1] = button; }} onClick={() => setSelected(1)}>
            <span className="card-glass" aria-hidden="true" />
            <svg className="contactless" viewBox="0 0 30 38" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" aria-hidden="true">
              <path d="M3 14.5a10 10 0 0 1 0 9M10 10.5a18 18 0 0 1 0 17M17 6.5a26 26 0 0 1 0 25M24 2.5a34 34 0 0 1 0 33" />
            </svg>
            <span className="card-signature" aria-hidden="true">𝕏&nbsp; khakha_x</span>
            <span className="card-visa" aria-hidden="true">VISA</span>
          </button>
          {selected === null && <ClickHint />}
        </div>
        <div className="scene-panel reveal-panel">
          <Title first="Fill" last="slider" id="fill-slider-title" />
          <div id="radius-panel" hidden={selected === null}>
            {selected !== null && <FillSlider label="Radius" min={0} max={48} unit="px" value={radii[selected]}
              className="h-10 sm:h-8" onChange={(value) => setRadii((old) => old.map((radius, index) => index === selected ? value : radius))} />}
          </div>
        </div>
      </div>
    </Scene>
  );
}

const notifications = [
  { name: "Mom", text: "Did you eat?", time: "now" },
  { name: "Priya", text: "Are you still up?", time: "2m" },
];

function Phone() {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(true);
  const phone = useRef<HTMLButtonElement>(null);

  return (
    <Scene name="switch-row" title="Switch row">
      <div className="scene-split phone-split" data-open={open} onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        phone.current?.focus();
        setOpen(false);
      }}>
        <div className="phone-wrap">
          <button className="phone" aria-label="Phone lock screen, edit notifications" aria-expanded={open}
            aria-controls="notification-panel" type="button" ref={phone} onClick={() => setOpen(true)}>
            <span className="phone-screen" aria-hidden="true">
              <span className="phone-island" />
              <span className="phone-date">Wednesday, December 23</span>
              <span className="phone-time">11:48</span>
              <span className="notifications" data-show={show}>
                {notifications.map(({ name, text, time }) => (
                  <span className="notification" key={name}>
                    <span className="notification-avatar">{name[0]}</span>
                    <span><b>{name}</b><br />{text}</span>
                    <small>{time}</small>
                  </span>
                ))}
              </span>
              <span className="phone-home" />
            </span>
          </button>
          {!open && <ClickHint />}
        </div>
        <div className="scene-panel reveal-panel">
          <Title first="Switch" last="row" id="switch-row-title" />
          <div id="notification-panel" hidden={!open}>
            <SwitchRow label="Show notifications" checked={show} onChange={setShow} className="h-11" />
          </div>
        </div>
      </div>
    </Scene>
  );
}

const faces = [
  { label: "Clock", value: "clock" },
  { label: "Weather", value: "weather" },
  { label: "Timer", value: "timer" },
] as const;

function Watch() {
  const [face, setFace] = useState<(typeof faces)[number]["value"]>("clock");
  return (
    <Scene name="segmented-control" title="Segmented control" night>
      <div className="watch-layout">
        <div className="watch" aria-hidden="true">
          <img src="/watch.svg" alt="" />
          <div className="watch-screen" data-face={face}>
            <div className="watch-face watch-clock"><span>10</span><span>09</span></div>
            <div className="watch-face watch-weather">
              <div><span>Sunny</span><span>10:09</span></div>
              <strong>24°</strong><i />
              <div className="watch-hours">
                {[["11", 25], ["12", 27], ["1", 28], ["2", 28], ["3", 26]].map(([hour, temperature]) => (
                  <span key={hour}><small>{hour}</small>{temperature}°</span>
                ))}
              </div>
            </div>
            <div className="watch-face watch-timer">
              <svg viewBox="0 0 268 320" fill="none" strokeWidth="16" strokeLinecap="round">
                <circle cx="134" cy="160" r="98" stroke="#3dffa0" opacity=".18" />
                <circle cx="134" cy="160" r="98" stroke="#3dffa0" pathLength="100" strokeDasharray="68 100" transform="rotate(-90 134 160)" />
              </svg>
              <span>3:24<small>Pasta</small></span>
            </div>
          </div>
        </div>
        <div className="scene-panel">
          <Title first="Segmented" last="control" id="segmented-control-title" />
          <SegmentedControl label="Watch screen" value={face} options={faces} onChange={setFace}
            className="watch-control h-10 w-full max-w-80 rounded-xl p-1 sm:h-9" />
        </div>
      </div>
    </Scene>
  );
}

const year = new Date().getUTCFullYear();
const start = Date.UTC(year, 0, 1);
const daysInYear = (Date.UTC(year + 1, 0, 1) - start) / 864e5;
const weeks: ContributionDay[][] = [];
let total = 0;
for (let index = 0; index < daysInYear; index++) {
  const date = new Date(start + index * 864e5);
  const weekday = date.getUTCDay();
  const weekend = weekday % 6 === 0;
  const sample = Math.abs(Math.sin(date.getTime() / 864e5 * 12.9898) * 43758.5453) % 1;
  const count = sample < (weekend ? .5 : .14) ? 0 : Math.ceil(sample * sample * (weekend ? 6 : 12));
  const level = count === 0 ? 0 : count < 3 ? 1 : count < 5 ? 2 : count < 8 ? 3 : 4;
  if (!weeks.length || !weekday) weeks.push([]);
  weeks.at(-1)!.push({ date: date.toISOString().slice(0, 10), count, level });
  total += count;
}
const formatDay = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "long", month: "long", day: "numeric" });

function Calendar() {
  const [day, setDay] = useState<ContributionDay | null>(null);
  return (
    <Scene name="heat-grid" title="Heat grid">
      <div className="calendar-layout">
        <div className="calendar-heading">
          <Title first="Heat" last="grid" id="heat-grid-title" />
          <p aria-live="polite">
            {day
              ? `${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDay.format(new Date(day.date))}`
              : `${total.toLocaleString("en-US")} contributions in ${year}`}
          </p>
        </div>
        <HeatGrid weeks={weeks} onDayChange={setDay} />
      </div>
    </Scene>
  );
}

function CopyScene() {
  return (
    <Scene name="copy-field" title="Copy field" night>
      <div className="copy-layout">
        <Title first="Copy" last="field" id="copy-field-title" />
        <CopyField value={installCommand("copy-field")} className="command-field" />
      </div>
    </Scene>
  );
}

function ThemeScene() {
  return (
    <Scene name="theme-toggle" title="Theme toggle">
      <div className="theme-layout">
        <ThemeToggle storageKey={themeKey} className="theme-demo size-24" />
        <Title first="Theme" last="toggle" id="theme-toggle-title" />
      </div>
    </Scene>
  );
}

export function Showcase() {
  useEffect(() => {
    const scheme = matchMedia("(prefers-color-scheme: dark)");
    function update(event: MediaQueryListEvent) {
      try { if (localStorage.getItem(themeKey)) return; } catch {}
      document.documentElement.classList.toggle("dark", event.matches);
    }
    scheme.addEventListener("change", update);
    return () => scheme.removeEventListener("change", update);
  }, []);

  return (
    <main className="showcase">
      <Hero />
      <Cards />
      <Phone />
      <Watch />
      <Calendar />
      <CopyScene />
      <ThemeScene />
      <Catalog />
      <footer className="home-footer">
        <a href="#top" aria-label="Back to Nook home"><Mark /></a>
        <a href={github}>View source on GitHub</a>
      </footer>
    </main>
  );
}
