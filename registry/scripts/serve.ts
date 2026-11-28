// Serves public/ the way the static host will, for install tests:
//   npx shadcn add http://localhost:4100/r/<name>.json
import { join } from "node:path";

const PUBLIC = join(import.meta.dir, "..", "public");
const port = Number(process.env.PORT ?? 4100);

Bun.serve({
  port,
  async fetch(req) {
    const path = new URL(req.url).pathname;
    if (path.includes("..")) return new Response("Bad path", { status: 400 });
    const file = Bun.file(join(PUBLIC, path));
    return (await file.exists()) ? new Response(file) : new Response("Not found", { status: 404 });
  },
});
console.log(`Serving ${PUBLIC} at http://localhost:${port}`);
