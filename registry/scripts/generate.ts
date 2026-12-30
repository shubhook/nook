// Builds registry.json (shadcn's registry format) from registry/items/<name>/.
//
// Each item folder holds:
//   <name>.tsx     the source files that get installed (any .ts/.tsx in the folder)
//   meta.json      { title, description, type? } where type defaults to "registry:component"
//   README.md      usage notes; its "## Requirements" section is copied into the item's `docs`
//
// npm dependencies and registry dependencies are read from the import statements,
// so nobody has to keep a hand-written list in sync with the code.
//
// `shadcn build` then turns registry.json into public/r/<name>.json with file contents inlined.

import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const ROOT = join(import.meta.dir, "..");
const ITEMS = join(ROOT, "items");
const HOMEPAGE = "https://nook-shubhook.vercel.app";

// Host-provided packages. Every React + Tailwind project already has these.
const PEERS = new Set(["react", "react-dom"]);

// Aliased imports that resolve to an item in shadcn's default registry.
const SHADCN_ITEMS: Record<string, string> = {
  "@/lib/utils": "utils",
};

type Meta = { title: string; description: string; type?: string };

function packageName(spec: string) {
  const parts = spec.split("/");
  return spec.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0];
}

function readImports(source: string) {
  const specs = new Set<string>();
  const re = /(?:import|export)\s[^'"]*?from\s*["']([^"']+)["']|import\s*["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)/g;
  for (const m of source.matchAll(re)) specs.add(m[1] ?? m[2] ?? m[3]);
  return specs;
}

function requirements(readme: string) {
  const match = readme.match(/^## Requirements\s*\n([\s\S]*?)(?=^## |(?![\s\S]))/m);
  return match?.[1].trim() || undefined;
}

async function buildItem(name: string) {
  const dir = join(ITEMS, name);
  const entries = await readdir(dir);
  const meta: Meta = JSON.parse(await readFile(join(dir, "meta.json"), "utf8"));
  const readme = entries.includes("README.md") ? await readFile(join(dir, "README.md"), "utf8") : "";
  const type = meta.type ?? "registry:component";

  const sources = entries.filter((f) => /\.tsx?$/.test(f)).sort();
  if (sources.length === 0) throw new Error(`${name}: no .ts/.tsx files`);

  const dependencies = new Set<string>();
  const registryDependencies = new Set<string>();

  for (const file of sources) {
    const code = await readFile(join(dir, file), "utf8");
    for (const spec of readImports(code)) {
      if (spec.startsWith(".")) continue;
      if (spec.startsWith("@/")) {
        const item = SHADCN_ITEMS[spec];
        if (!item) throw new Error(`${name}/${file}: no registry mapping for "${spec}"`);
        registryDependencies.add(item);
        continue;
      }
      if (spec.startsWith("next") || spec.startsWith("@next/")) {
        throw new Error(`${name}/${file}: imports "${spec}". Nook components must not depend on Next.js.`);
      }
      const pkg = packageName(spec);
      if (!PEERS.has(pkg)) dependencies.add(pkg);
    }
  }

  return {
    name,
    type,
    title: meta.title,
    description: meta.description,
    ...(dependencies.size && { dependencies: [...dependencies].sort() }),
    ...(registryDependencies.size && { registryDependencies: [...registryDependencies].sort() }),
    files: sources.map((file) => ({ path: `items/${name}/${file}`, type })),
    ...(requirements(readme) && { docs: requirements(readme) }),
  };
}

const names = (await readdir(ITEMS, { withFileTypes: true }))
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

const registry = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "nook",
  homepage: HOMEPAGE,
  items: await Promise.all(names.map(buildItem)),
};

await writeFile(join(ROOT, "registry.json"), JSON.stringify(registry, null, 2) + "\n");
console.log(`registry.json: ${names.length} item(s): ${names.join(", ")}`);
