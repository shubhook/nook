import { useEffect, useRef, useState } from "react";

export function installCommand(name: string) {
  return `npx shadcn@latest add ${window.location.origin}/r/${name}.json`;
}

export function InstallButton({ name, title }: { name: string; title: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(installCommand(name));
      setStatus("copied");
      timer.current = setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setStatus("manual");
    }
  }

  return (
    <div className="scene-install">
      <button type="button" className="quiet-button" onClick={copy} aria-label={`Copy install command for ${title}`}>
        {status === "copied" ? "Install command copied" : "Use this component"}
      </button>
      <span role="status" className="sr-only">{status === "copied" && "Install command copied"}</span>
      {status === "manual" && <code tabIndex={0}>{installCommand(name)}</code>}
    </div>
  );
}
