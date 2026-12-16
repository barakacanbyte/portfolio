// Runs after `vite build` and `vite build --ssr`. Injects the server-rendered
// app into dist/index.html so the first HTML response contains the page text.
import { readFile, writeFile, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const htmlPath = path.join(root, "dist", "index.html");
const ssrDir = path.join(root, "dist-ssr");

const { render } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

const placeholder = '<div id="root"></div>';
const template = await readFile(htmlPath, "utf8");
if (!template.includes(placeholder)) {
  throw new Error(`prerender: ${placeholder} not found in dist/index.html`);
}

const appHtml = render();
await writeFile(
  htmlPath,
  template.replace(placeholder, `<div id="root">${appHtml}</div>`)
);
await rm(ssrDir, { recursive: true, force: true });

console.log(`prerender: wrote ${appHtml.length} chars of HTML into dist/index.html`);
