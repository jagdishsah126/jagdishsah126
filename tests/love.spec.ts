import { expect, test } from "@playwright/test";
import { ALL_PROJECT_BODIES, PORTFOLIO_DATA } from "../src/data/portfolioData";
import { TOPICS } from "../src/data/topics";

test("the portrait link opens the larger photo on About", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/");
  const portraitLink = page.getByRole("link", { name: "About Jagdish Sah" });
  await expect(portraitLink).toHaveAttribute("href", "/about/");
  await portraitLink.locator("img").evaluate((image: HTMLImageElement) => image.decode());
  await portraitLink.press("Enter");
  await expect(page).toHaveURL(/\/about\/$/);
  const portrait = page.getByRole("img", { name: /Jagdish Sah smiling/ });
  await expect(portrait).toBeVisible();
  await portrait.evaluate((image: HTMLImageElement) => image.decode());
  await page.getByRole("link", { name: "View my CV" }).click();
  await expect(page.getByRole("img", { name: "Jagdish Sah" })).toHaveAttribute(
    "src",
    /hero-portrait/,
  );
});

test("the childhood album opens each print and returns focus to the journey", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/about/#childhood");
  const prints = page.locator("#childhood").getByRole("button", { name: /^Enlarge photo/ });
  const viewer = page.getByRole("dialog", { name: "Growing up" });
  const photo = viewer.getByRole("img");
  await expect(prints).toHaveCount(3);
  for (const print of await prints.all()) {
    const thumbnail = print.locator("img");
    await thumbnail.evaluate((image: HTMLImageElement) => image.decode());
    await print.press("Enter");
    await expect(photo).toHaveAttribute("alt", (await thumbnail.getAttribute("alt"))!);
    await page.keyboard.press("Escape");
    await expect(print).toBeFocused();
  }
  await page.setViewportSize({ width: 568, height: 320 });
  await prints.first().click();
  await page.keyboard.press("ArrowLeft");
  await expect(photo).toHaveAttribute("alt", /selfie/);
  await viewer.getByRole("button", { name: "Next photo" }).click();
  await expect(photo).toHaveAttribute("alt", /sunglasses/);
  expect(await viewer.evaluate((el) => el.scrollHeight <= el.clientHeight)).toBe(true);
  await viewer.getByRole("button", { name: "Close photo" }).click();
  await expect(viewer).toBeHidden();
});

test("all nine portraits and group photos load on About", async ({ page }) => {
  await page.goto("/about/");
  const images = page.locator(".journey-photo img, .journey-prints img");
  await expect(images).toHaveCount(9);
  const sources = new Set<string>();
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    sources.add(
      await image.evaluate(async (img: HTMLImageElement) => {
        await img.decode();
        return img.currentSrc;
      }),
    );
  }
  expect(sources.size).toBe(9);
  for (const id of ["friends", "outings"]) {
    await page
      .locator("#" + id + " button")
      .first()
      .click();
    const viewer = page.getByRole("dialog");
    await viewer.getByRole("button", { name: "Next photo" }).click();
    await expect(viewer.getByRole("img")).toHaveAttribute("src", /pair|pool/);
    await page.keyboard.press("Escape");
  }
});

test("six letters, keyboard navigation, focus return and romantic projects", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("img", {name:/A lantern/}).evaluate((img:HTMLImageElement)=>img.decode());
  const opener = page.getByRole("button", {name:"Open a letter"});
  await opener.press("Enter");
  const dialog = page.getByRole("dialog");
  const titles = new Set();
  for (let n=0;n<6;n++) {
    await expect(dialog).toContainText("Letter 0"+(n+1));
    titles.add(await dialog.locator("h2").textContent());
    await page.keyboard.press("ArrowRight");
  }
  expect(titles.size).toBe(6);
  await dialog.getByRole("button", {name:"Previous letter"}).click();
  await expect(dialog).toContainText("Letter 06");
  await page.keyboard.press("Escape");
  await expect(opener).toBeFocused();
  await page.getByRole("button",{name:"Love",exact:true}).click();
  await expect(page.locator(".entry-title")).toHaveCount(3);
  await expect(page.locator("#selected a[href='https://moon.jagdishsah.com.np/']")).toHaveCount(1);
});

test("project search, filtered shuffle, keyboard focus and empty results", async ({ page }) => {
  await page.goto("/#work");
  const rows = page.locator("#work button[aria-expanded]");
  const search = page.getByRole("searchbox");
  await expect(rows).toHaveCount(ALL_PROJECT_BODIES.length);
  await page.getByRole("button", { name: "Web", exact: true }).click();
  await expect(rows).toHaveCount(2);
  await page.getByRole("button", { name: "Surprise me" }).click();
  const selected = page.locator("#work button[aria-expanded=true]");
  await expect(selected).toBeFocused();
  const id = await selected.getAttribute("id");
  await page.getByRole("button", { name: "Surprise me" }).click();
  await expect(selected).not.toHaveAttribute("id", id!);
  await search.fill("unknown-technology");
  await expect(rows).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Surprise me" })).toBeDisabled();
  await page.getByRole("button", { name: "Clear search and filters" }).click();
  await search.fill("python   archive");
  await expect(page.locator("#nepse-floorsheet")).toBeVisible();
  await page.locator("#nepse-floorsheet").press("Enter");
  await expect(page).toHaveURL(/#nepse-floorsheet$/);
  await page.getByRole("link", { name: "Project details", exact: true }).click();
  await expect(page).toHaveURL(/\/projects\/#nepse-floorsheet$/);
  await expect(page.locator("#nepse-floorsheet")).toHaveAttribute("aria-expanded", "true");
});

test("permalinks survive reload and private projects never link to source", async ({ page }) => {
  await page.goto("/projects/#the-moon");
  await expect(page.locator("#the-moon")).toHaveAttribute("aria-expanded", "true");
  await page.locator("#my-nepse-diary").click();
  await page.reload();
  await expect(page.locator("#my-nepse-diary")).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByText("Private project").filter({ visible: true })).toHaveCount(1);
  await expect(
    page
      .locator("#details-my-nepse-diary a, #details-nepse-data a")
      .filter({ hasText: "Source code" }),
  ).toHaveCount(0);
  expect(await page.content()).not.toMatch(/DayaSah\/(My_Nepse_Diary|Nepse_Data)/);
});

test("mobile navigation, article and contact links", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/?r=0");
  const menu = page.getByRole("button", { name: "Menu" });
  await menu.click();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await page.getByRole("navigation", { name: "Portfolio" }).getByText("Writing").click();
  const article = TOPICS[0].posts[0];
  await page.getByText(article.title, { exact: true }).click();
  await expect(page.getByRole("heading", { name: article.title })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await menu.click();
  await page.getByRole("navigation", { name: "Portfolio" }).getByText("Contact").click();
  await expect(page.getByRole("button", { name: "Open email draft" })).toBeVisible();
  await expect(page.locator("form")).toHaveAttribute(
    "action",
    "mailto:" + PORTFOLIO_DATA.personal.email,
  );
});

test("CV prints without navigation, with education and featured projects", async ({ page }) => {
  await page.goto("/cv/");
  await page.emulateMedia({ media: "print" });
  await expect(page.locator("nav:visible")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Education", exact: true })).toBeVisible();
  await expect(page.locator(".cv-work h3")).toHaveCount(
    ALL_PROJECT_BODIES.filter((p) => p.isFlagship).length,
  );
});

test("the love edition stays within the page at phone and tablet widths", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 390, 768, 961, 1024, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
    await page.getByRole("button", { name: "Open a letter" }).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
    await page.getByRole("button", { name: "Close letter" }).click();
  }
});

test("project share card is served and the planetarium remains accessible", async ({ page }) => {
  const preview = await page.request.get("/share/projects/");
  expect(preview.status()).toBe(200);
  expect(preview.headers()["content-type"]).toBe("image/png");
  await page.goto("/projects/");
  await page.getByRole("link", { name: "Explore the planetarium" }).click();
  await expect(page.locator("canvas[tabindex]")).toBeVisible();
  await page.getByRole("link", { name: "Home", exact: true }).click();
  await expect(page.locator("canvas")).toHaveCount(0);
});

test("project link copy works and falls back to selectable text", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/projects/#canteen-pwa");
  const button = page.getByRole("button", { name: "Copy link" });
  await button.click();
  await expect(page.getByText("Project link copied.")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(page.url());
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { value: undefined }));
  await button.click();
  await expect(page.getByText(/Copy this link manually/)).toContainText(page.url());
});

test("the love edition links to the journey and its projects", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /My story/ }).press("Enter");
  const stops = page.getByRole("navigation", { name: "Jump to a stop" });
  for (const [i, step] of PORTFOLIO_DATA.journey.entries()) {
    await expect(stops.getByRole("link").nth(i)).toHaveAttribute("href", "#" + step.anchor);
  }
  await stops.locator('a[href="#pokhara"]').click();
  await expect(page.locator("#pokhara")).toBeInViewport();
  await page.getByRole("link", { name: "Explore the hostel canteen app" }).click();
  await expect(page.locator("#canteen-pwa")).toHaveAttribute("aria-expanded", "true");
});

test("albums distinguish horizontal swipes from vertical scrolling", async ({ page }) => {
  await page.goto("/about/#friends");
  await page.locator("#friends button").first().click();
  const photo = page.getByRole("dialog").getByRole("img");
  for (const [x, y, expected] of [
    [160, 20, "group"],
    [25, 170, "pair"],
    [290, 180, "group"],
  ] as const) {
    await photo.dispatchEvent("touchstart", {
      touches: [{ identifier: 1, clientX: 170, clientY: 180 }],
    });
    await photo.dispatchEvent("touchend", {
      changedTouches: [{ identifier: 1, clientX: x, clientY: y }],
    });
    await expect(photo).toHaveAttribute("src", new RegExp(expected));
  }
});

test("each project has a distinct scene and the wildlife trail is searchable", async ({ page }) => {
  await page.goto("/projects/");
  const scenes = page.locator(".habitat img");
  await expect(scenes).toHaveCount(ALL_PROJECT_BODIES.length);
  const tiles = await scenes.evaluateAll(async (images) =>
    Promise.all(images.map(async (node) => {
      const image = node as HTMLImageElement;
      image.loading = "eager";
      await image.decode();
      return [image.src, image.style.left, image.style.top].join(" ");
    })),
  );
  expect(new Set(tiles).size).toBe(tiles.length);
  await page.getByRole("button", { name: "Wildlife" }).click();
  await expect(scenes).toHaveCount(7);
  await page.getByRole("searchbox").fill("red panda");
  await expect(scenes).toHaveCount(1);
  const card = page.locator("#project-zara");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await card.hover({ position: { x: 60, y: 45 } });
  await expect(card).toHaveAttribute("style", /rotateX/);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(card).toHaveCSS("transform", "none");
  await card.click();
  await expect(page.locator("#details-project-zara")).toBeVisible();
});

test("illustrated trail, topic covers and CV links work on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  for (const [url, selector, count] of [
    ["/about/", ".journey-stops", PORTFOLIO_DATA.journey.length],
    ["/topics/", ".shelf", TOPICS.length],
    ["/cv/", ".cv-work", ALL_PROJECT_BODIES.filter((p) => p.isFlagship).length],
  ] as const) {
    await page.goto(url);
    const covers = page.locator(selector + " .habitat img");
    await expect(covers).toHaveCount(count);
    for (const cover of await covers.all()) {
      await cover.scrollIntoViewIfNeeded();
      await cover.evaluate((image: HTMLImageElement) => image.decode());
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
    if (url === "/about/") {
      await page.locator(".next-stop").first().click();
      await expect(page.locator("#bardiya")).toBeInViewport();
    } else if (url === "/topics/") {
      await page.locator(".topic-link").first().click();
      await expect(page.locator(".chapter .habitat")).toBeVisible();
    }
  }
  await page.getByRole("link", { name: "Technical skills" }).click();
  await expect(page.locator("#skills")).toBeInViewport();
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".cv-art:visible, .cv-nav:visible")).toHaveCount(0);
});

test("the lakeside extends behind page margins, cards, forms and the footer", async ({ page }) => {
  for (const [path, surface] of [
    ["/", ".site-end"],
    ["/projects/", ".entry-title"],
    ["/about/", ".journey-stop"],
    ["/topics/", ".book"],
    ["/topics/life/", ".reading article"],
    ["/cv/", "#education"],
    ["/contact/", ".contact form"],
    ["/missing/", ".page-intro"],
  ]) {
    await page.goto(path);
    const trees = await page.evaluate(() => getComputedStyle(document.body, "::before").backgroundImage);
    expect(trees).toContain("afterglow.webp");
    const bg = await page.locator(surface).first().evaluate(el => getComputedStyle(el).backgroundColor);
    expect(bg).toMatch(/^rgba?\((0|[1-9][0-9]?), /);
  }
  await page.goto("/cv/");
  await page.emulateMedia({ media: "print" });
  expect(await page.evaluate(() => getComputedStyle(document.body, "::before").backgroundImage)).toBe("none");
});

test("showcase links, public screenshots and cover-only fallbacks", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".cv-shortcut")).toHaveAttribute("href", "/cv/");
  await expect(page.locator("#selected img")).toHaveCount(3);
  for (const p of ALL_PROJECT_BODIES) {
    await page.locator("#" + p.id).click();
    const screenshot = page.locator("#details-" + p.id + " .preview img");
    if (!p.liveUrl || p.privateSource || p.liveUrl.startsWith("https://github.com/")) {
      await expect(screenshot).toHaveCount(0);
    } else {
      await screenshot.scrollIntoViewIfNeeded();
      await screenshot.evaluate((img: HTMLImageElement) => img.decode());
    }
  }
});
