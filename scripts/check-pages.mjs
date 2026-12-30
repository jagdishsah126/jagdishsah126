// Run after npm run build. Uses only Node and the generated HTML.
import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";

const read = (path) => readFileSync(path, "utf8");
const pages = [
  ...read("public/sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g),
].map(([, href]) => new URL(href).pathname);
assert(pages.length >= 14 && new Set(pages).size === pages.length);
const html = (path) =>
  read(".next/server/app/" + (path.slice(1, -1) || "index") + ".html");
const projects = html("/projects/");
for (const path of pages) {
  const document = html(path);
  assert.equal(document.match(/<h1\b/g)?.length, 1, path);
  assert.equal(document.match(/<main\b/g)?.length, 1, path);
  assert(
    document.includes(
      'rel="canonical" href="https://jagdishsah.com.np' + path + '"',
    ),
    path,
  );
  assert(document.includes('name="robots" content="noindex, follow"'), path);
  for (const [, link] of document.matchAll(/<a [^>]*?href="(\/[^"]*)"/g)) {
    const [route, id] = link.split("#");
    assert(pages.includes(route), path + " links to missing " + route);
    if (id)
      assert(html(route).includes('id="' + id + '"'), "Missing anchor " + link);
  }
  for (const [, src] of document.matchAll(/<img [^>]*?src="(\/[^"]*)"/g)) {
    assert(
      existsSync(src.replace(/^\/_next\//, ".next/").replace(/^\//, "public/")),
      src,
    );
  }
}
assert(projects.match(/<details id=/g)?.length >= 17);
assert(read(".next/server/app/_not-found.html").includes("Missing "));
console.log(
  "Verified",
  pages.length,
  "pages, links, images, project entries and 404",
);
