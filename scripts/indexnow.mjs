#!/usr/bin/env node
// Tell IndexNow search engines (Bing, Yandex, Naver, Seznam…) which pages changed.
// Run AFTER a production deploy is live:
//   node scripts/indexnow.mjs quiz/maths-higher           -> every URL in that section's sitemap
//   node scripts/indexnow.mjs quiz/science/6 blog/my-post   -> only URLs starting with these paths
//   node scripts/indexnow.mjs --dry quiz/maths-higher       -> list URLs, send nothing
// Arguments are path prefixes. URLs are read from the live sitemaps listed in robots.txt,
// so only real, public pages are ever submitted. Submit changed pages only, not the whole site.

const HOST = "www.thepractiseground.in";
const KEY = "476ef707ac61c583e178fe2f20d453c4"; // public by design: served at /<KEY>.txt
const ORIGIN = `https://${HOST}`;

const args = process.argv.slice(2);
const dry = args.includes("--dry");
const prefixes = args.filter((a) => a !== "--dry").map((p) => "/" + p.replace(/^\/+|\/+$/g, ""));
if (!prefixes.length) {
  console.error("Give at least one path prefix, e.g. node scripts/indexnow.mjs quiz/maths-higher");
  process.exit(1);
}

const robots = await (await fetch(`${ORIGIN}/robots.txt`)).text();
const sitemaps = [...robots.matchAll(/^Sitemap:\s*(\S+)/gim)].map((m) => m[1]);
const all = new Set();
for (const sm of sitemaps) {
  const xml = await (await fetch(sm)).text();
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) all.add(m[1].trim());
}
const urls = [...all].filter((u) => {
  const path = u.slice(ORIGIN.length) || "/";
  return prefixes.some((p) => path === p || path.startsWith(p + "/"));
});
if (!urls.length) {
  console.error(`No sitemap URLs match ${prefixes.join(", ")}`);
  process.exit(1);
}
console.log(`${urls.length} URLs match ${prefixes.join(", ")}`);
if (dry) {
  urls.forEach((u) => console.log("  " + u));
  process.exit(0);
}

const keyCheck = await fetch(`${ORIGIN}/${KEY}.txt`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) {
  console.error("Key file is not live yet; deploy first.");
  process.exit(1);
}

for (let i = 0; i < urls.length; i += 10000) {
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList: urls.slice(i, i + 10000) }),
  });
  console.log(`IndexNow responded ${res.status} ${res.statusText}`); // 200/202 = accepted
  if (res.status >= 300) process.exit(1);
}
