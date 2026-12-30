import { expect, test } from "@playwright/test";
import { ALL_PROJECT_BODIES, PORTFOLIO_DATA } from "../src/data/portfolioData";
import { TOPICS } from "../src/data/topics";

test("the portrait stamp opens the larger photo on About", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/");
  const stamp = page.getByRole("link", { name: "About Jagdish Sah" });
  await expect(stamp).toHaveAttribute("href", "/about/");
  await stamp.locator("img").evaluate((image: HTMLImageElement) => image.decode());
  await stamp.press("Enter");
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

test("both lake views survive flipping through the journey", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("canvas")).toHaveCount(0);
  await expect(page.getByRole("img", { name: /sunrise/ })).toBeVisible();
  await page.getByRole("button", { name: "Moonrise" }).click();
  await expect(page.getByRole("img", { name: /Moonlight/ })).toHaveJSProperty("complete", true);
  await page.getByRole("button", { name: "Flip for my story" }).click();
  for (const [i, stop] of PORTFOLIO_DATA.journey.entries()) {
    await page.getByRole("button", { name: new RegExp(`^Stop ${i + 1},`) }).click();
    await expect(page.getByRole("heading", { name: stop.location.split(",")[0] })).toBeVisible();
  }
  await page.getByRole("button", { name: "See the lake" }).click();
  await expect(page.getByRole("button", { name: "Moonrise" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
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

test("the postcard stays within the page at phone and tablet widths", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 390, 768, 961, 1024, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
    await page.getByRole("button", { name: "Flip for my story" }).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
    await page.getByRole("button", { name: "See the lake" }).click();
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

test("a postcard stop links to the matching story and project", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Flip for my story" }).press("Enter");
  await expect(page.getByRole("button", { name: /^Stop 1,/ })).toBeFocused();
  for (const [i, step] of PORTFOLIO_DATA.journey.entries()) {
    await page.getByRole("button", { name: new RegExp(`^Stop ${i + 1},`) }).click();
    await expect(page.locator(".story a")).toHaveAttribute("href", "/about/#" + step.anchor);
    await page.locator(".snapshot").evaluate((img: HTMLImageElement) => img.decode());
  }
  await page.locator(".story a").click();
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
