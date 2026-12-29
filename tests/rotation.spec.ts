import { expect, test, type Page } from "@playwright/test";

const main = "https://jagdishsah.com.np";
const legacy = "https://legacy.jagdishsah.com.np";
const swarm = "https://swarm.jagdishsah.com.np";
const postcard = "https://postcard.jagdishsah.com.np";
const desktop = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/136.0 Safari/537.36";

// Exercise the production head script with real per-origin sessionStorage. Serve
// it locally on the four hostnames so no test contacts a deployed portfolio.
async function serveGuard(page: Page) {
  const html = await (await page.request.get("/")).text();
  const head = html.split("</head>")[0];
  const guard = head.match(/<script>[^<]*__rot[^<]*<\/script>/)?.[0];
  expect(guard).toBeTruthy();
  const visits: string[] = [];
  await page.route("**/*", (route) => {
    const request = route.request();
    if (!request.isNavigationRequest()) return route.abort();
    visits.push(request.url());
    return route.fulfill({
      contentType: "text/html",
      body: `<!DOCTYPE html><html><head>${guard}</head><body>Ready</body></html>`,
    });
  });
  return visits;
}

async function refreshTo(page: Page, destination: string) {
  await page.reload({ waitUntil: "commit" });
  await expect(page).toHaveURL(destination);
  await expect(page.locator("body")).toHaveText("Ready");
}

test.use({ userAgent: desktop });

test("homepages include Postcards in every cycle and preserve referral data", async ({ page }) => {
  const visits = await serveGuard(page);
  const suffix = "/?ref=mail&tag=one&tag=two#work";
  await page.goto(main + suffix);
  await expect(page).toHaveURL(main + suffix);
  for (const site of [swarm, postcard, main, legacy, swarm, postcard]) {
    await refreshTo(page, site + suffix);
  }
  // One original load, then one reload and one handoff for each transition.
  expect(visits).toHaveLength(13);
});

test("a direct postcard visit stays put and a new tab starts independently", async ({
  page,
  context,
}) => {
  await serveGuard(page);
  await page.goto(postcard);
  await expect(page).toHaveURL(postcard + "/");
  await refreshTo(page, swarm + "/");
  const second = await context.newPage();
  await serveGuard(second);
  await second.goto(postcard);
  await expect(second).toHaveURL(postcard + "/");
});

test("mobile's legacy entry, old step values, and inner pages are handled safely", async ({
  page,
}) => {
  const visits = await serveGuard(page);
  await page.goto(legacy + "/?r=0&ref=mobile");
  await expect(page).toHaveURL(legacy + "/?ref=mobile");
  await refreshTo(page, swarm + "/?ref=mobile");
  await refreshTo(page, postcard + "/?ref=mobile");
  await refreshTo(page, main + "/?ref=mobile");
  const before = visits.length;
  await page.goto(postcard + "/?r=3&ref=old#top");
  await expect(page).toHaveURL(postcard + "/?ref=old#top");
  expect(visits).toHaveLength(before + 1);
  await page.goto(postcard + "/projects/?r=2#the-moon");
  await refreshTo(page, postcard + "/projects/?r=2#the-moon");
});

test("blocked storage leaves the postcard usable", async ({ page }) => {
  await serveGuard(page);
  await page.addInitScript(() =>
    Object.defineProperty(window, "sessionStorage", {
      get() {
        throw new DOMException("Blocked", "SecurityError");
      },
    }),
  );
  await page.goto(postcard + "/?r=2&ref=test");
  await refreshTo(page, postcard + "/?ref=test");
});

test("development and preview hosts do not redirect to production", async ({ page }) => {
  await serveGuard(page);
  const preview = "https://postcard-preview.example/";
  await page.goto(preview);
  await refreshTo(page, preview);
});

test.describe("crawlers", () => {
  test.use({ userAgent: "Googlebot/2.1" });
  test("homepage stays put without setting rotation state", async ({ page }) => {
    await serveGuard(page);
    await page.goto(postcard);
    await refreshTo(page, postcard + "/");
    expect(await page.evaluate(() => sessionStorage.getItem("__rot"))).toBeNull();
  });
});

test("revisiting the primary address in one tab advances its own counter", async ({ page }) => {
  await serveGuard(page);
  await page.goto(main);
  await refreshTo(page, swarm + "/");
  await page.goto(main, { waitUntil: "commit" });
  await expect(page).toHaveURL(postcard + "/");
});
