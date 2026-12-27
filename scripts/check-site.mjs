// Crawls a running copy of the site and checks every page, internal link, #anchor and photo.
// Usage: npm run test:site -- http://localhost:3000
const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const pages = new Map();
const assets = new Set();
const problems = [];
const queue = ["/"];
const links = [];

while (queue.length) {
  const path = queue.shift();
  if (pages.has(path)) continue;
  const reply = await fetch(base + path);
  const html = await reply.text();
  pages.set(path, html);
  if (!reply.ok) { problems.push(`${reply.status} ${path}`); continue; }
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) problems.push(`${path} should have exactly one h1`);
  if (/<img(?![^>]*\salt=)/.test(html)) problems.push(`${path} has an image without alt text`);
  for (const [, href] of html.matchAll(/<a[^>]*\shref="([^"]*)"/g)) {
    if (!href || href === "#") problems.push(`${path} has an empty link`);
    if (!href.startsWith("/")) continue;
    const [to, hash] = href.split("#");
    links.push([path, to || path, hash]);
    if (!pages.has(to) && !queue.includes(to)) queue.push(to);
  }
  for (const [file] of html.matchAll(/\/(?:images|events)\/[\w/-]+\.webp/g)) assets.add(file);
}
for (const [from, to, hash] of links) if (hash && !pages.get(to)?.includes(`id="${hash}"`)) problems.push(`${from} links to missing ${to}#${hash}`);
await Promise.all([...assets].map(async (file) => { const r = await fetch(base + file, { method: "HEAD" }); if (!r.ok) problems.push(`${r.status} ${file}`); }));
const lost = await fetch(`${base}/this-page-does-not-exist`);
if (lost.status !== 404) problems.push(`Unknown pages answer ${lost.status}, expected 404`);

console.log(`${pages.size} pages, ${links.length} links, ${assets.size} photo files checked`);
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log("No problems found");
