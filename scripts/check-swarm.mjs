// Run after next build. No database, credentials or browser are needed.
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { runInNewContext } from "node:vm";

const html = readFileSync(".next/server/app/index.html", "utf8");
const head = html.split("</head>")[0];
const body = html.split("<body>")[1].split("<script")[0];
assert.match(head, /name="robots" content="noindex, follow"/);
assert.match(head, /rel="canonical" href="https:\/\/jagdishsah\.com\.np\/?"/);
const ids = Array.from(body.matchAll(/\sid="([^"]+)"/g), (m) => m[1]);
assert.equal(new Set(ids).size, ids.length, "Duplicate IDs");
const projects = Array.from(body.matchAll(/<details\b[^>]* id="([^"]+)"/g), (m) => m[1]);
assert.ok(projects.length >= 17 && projects.includes("project-zara"));
assert.ok(body.includes('class="stat-value">' + projects.length + "</div>"));
for (const [, target] of body.matchAll(/href="#([^"]+)"/g)) {
  assert.ok(ids.includes(target), "Broken link to " + target);
}
assert.doesNotMatch(body, /DayaSah\/(Nepse_Data|My_Nepse_Diary)|YourZara\/The-Eternal-Memory/i);
for (const file of ["github-avatar.webp", "broker-flow.jpg", "canteen.gif", "moon.jpg"]) {
  assert.ok(existsSync("public/media/" + file), file);
}

// Exercise the actual guard from the built Swarm page without making network requests.
const script = head.match(/<script>([^<]*__rot[^<]*)<\/script>/)?.[1];
assert.ok(script);
const origin = "https://swarm.jagdishsah.com.np";
let step = null;
function load(path, userAgent = "Mozilla/5.0") {
  let target;
  runInNewContext(script, {
    URLSearchParams,
    navigator: { userAgent },
    location: {
      origin,
      pathname: path,
      search: "?ref=test",
      hash: "#matrix",
      replace(url) {
        target = url;
      },
    },
    sessionStorage: {
      getItem() {
        return step;
      },
      setItem(key, value) {
        step = value;
      },
    },
  });
  return target;
}
assert.equal(load("/", "Googlebot"), undefined);
assert.equal(step, null);
assert.equal(load("/"), undefined);
assert.equal(load("/projects/"), undefined);
assert.equal(load("/"), "https://postcard.jagdishsah.com.np/?ref=test&r=2#matrix");
console.log(
  "Verified",
  projects.length,
  "projects, section links, media, metadata and Swarm handoff.",
);
