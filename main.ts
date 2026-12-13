// Token Launch Radar - entry point.
// The dashboard itself is a self-contained single-file HTML app in index.html
// (no build step, no external assets, no network calls). Open index.html
// in any browser to use it. This entry simply serves that file when run
// with a TypeScript-capable runtime (e.g. Deno: `deno run --allow-read --allow-net main.ts`).

const html = await Deno.readTextFile(new URL("./index.html", import.meta.url));

Deno.serve({ port: 8000 }, () =>
  new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } })
);

console.log("Token Launch Radar running at http://localhost:8000");
