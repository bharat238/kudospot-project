// After `vite build`: give each public route its own static <head>, so crawlers
// and link previews that do not run JavaScript see the right tags. Also writes
// sitemap.xml from the same route list.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const { origin, routes } = JSON.parse(readFileSync("src/seo/routes.json", "utf8"));
const template = readFileSync("dist/index.html", "utf8");
const escape = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const setContent = (html, attr, name, value) =>
  html.replace(new RegExp(`(<meta ${attr}="${name}" content=")[^"]*(")`), (_, a, b) => a + escape(value) + b);

for (const [path, { title, description }] of Object.entries(routes)) {
  if (path === "/") continue;
  const url = origin + path;
  let html = template.replace(/<title>[^<]*<\/title>/, () => `<title>${escape(title)}</title>`);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, (_, a, b) => a + url + b);
  html = setContent(html, "name", "description", description);
  html = setContent(html, "property", "og:url", url);
  html = setContent(html, "property", "og:title", title);
  html = setContent(html, "property", "og:description", description);
  html = setContent(html, "name", "twitter:title", title);
  html = setContent(html, "name", "twitter:description", description);
  const file = `dist${path}.html`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

const urls = Object.keys(routes).map((p) => `  <url><loc>${origin}${p}</loc></url>`).join("\n");
writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
console.log(`SEO: ${Object.keys(routes).length} routes written`);
