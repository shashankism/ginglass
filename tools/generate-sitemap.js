// Run `node tools/generate-sitemap.js` anytime you add new authors to data/authors-index.json
const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const authors = JSON.parse(fs.readFileSync(path.join(rootDir, "data", "authors-index.json"), "utf8"));
const today = new Date().toISOString().slice(0, 10);

const xmlEscape = (s) => String(s)
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;")
  .replace(/'/g, "&apos;");

const core = [
  { loc: "https://quotlly.com/", freq: "daily", prio: "1.0" },
  { loc: "https://quotlly.com/about.html", freq: "monthly", prio: "0.6" },
  { loc: "https://quotlly.com/contact.html", freq: "monthly", prio: "0.5" },
  { loc: "https://quotlly.com/privacy.html", freq: "yearly", prio: "0.4" },
  { loc: "https://quotlly.com/terms.html", freq: "yearly", prio: "0.4" }
];

const lines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
];

for (const page of core) {
  lines.push(`  <url><loc>${xmlEscape(page.loc)}</loc><lastmod>${today}</lastmod><changefreq>${page.freq}</changefreq><priority>${page.prio}</priority></url>`);
}

for (const a of [...authors].sort((x, y) => x.slug.localeCompare(y.slug))) {
  const loc = `https://quotlly.com/author.html?author=${a.slug}`;
  const prio = (a.quote_count || 0) >= 10 ? "0.8" : "0.7";
  lines.push(`  <url><loc>${xmlEscape(loc)}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>${prio}</priority></url>`);
}

lines.push("</urlset>", "");
fs.writeFileSync(path.join(rootDir, "sitemap.xml"), lines.join("\n"), "utf8");
console.log(`Updated sitemap.xml with ${core.length + authors.length} URLs.`);
