const fs = require("node:fs");
const path = require("node:path");
const { pages, metadata } = require("../src/seo.mjs");

const template = fs.readFileSync("build/index.html", "utf8");
const escape = text => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const routes = Object.keys(pages);
const links = routes.map(route =>
  `<a href="${route}">${escape(pages[route][0])}</a>`
).join(" · ");

// Generate clean-URL entry points for crawlers that do not run React.
for (const route of routes) {
  const { title, description, url, tags, schema } = metadata(route);
  const head = [
    `<title>${escape(title)}</title>`,
    `<link rel="canonical" href="${url}">`,
    ...Object.entries(tags).map(([key, value]) =>
      `<meta ${key.startsWith("og:") ? "property" : "name"}="${key}" content="${escape(value)}">`
    ),
    `<script type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>`
  ].join("\n");
  const html = template.replace(/<title>.*?<\/title>/, () => head)
    .replace(/<noscript>.*?<\/noscript>/, () =>
      `<noscript><h1>${escape(title)}</h1><p>${escape(description)}</p><nav>${links}</nav></noscript>`
    );
  if (!html.includes(head)) throw new Error("Missing metadata for " + route);
  const file = route === "/" ? "build/index.html" : `build${route}.html`;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

fs.writeFileSync("build/sitemap.xml", [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map(route => `  <url><loc>${metadata(route).url}</loc></url>`),
  "</urlset>"
].join("\n"));
