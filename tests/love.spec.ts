import { expect, test } from "@playwright/test";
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
  await expect(page.locator(".examples article")).toHaveCount(3);
  await expect(page.locator(".examples a[href='https://moon.jagdishsah.com.np/']")).toHaveCount(1);
});
test("the nine chapters lead to their original pages",async({page})=>{
  await page.goto("/topics/");
  const links=await page.locator(".chapters a").evaluateAll(nodes=>nodes.map(node=>node.getAttribute("href")));
  expect(new Set(links).size).toBe(9);
  for(const url of links) expect(url).toMatch(/^https:\/\/emotion\.jagdishsah\.com\.np\/.+\.html$/);
});
test("the photo albums and keyboard controls still work",async({page})=>{
  await page.goto("/about/");
  await expect(page.locator("main img:not(dialog img)")).toHaveCount(9);
  const photo=page.locator("#childhood button").first();
  await photo.click();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("dialog[open] img")).toHaveAttribute("alt",/doorway/);
  await page.keyboard.press("Escape");
  await expect(photo).toBeFocused();
});
test("love CV prints without navigation or controls",async({page})=>{
  await page.goto("/cv/");
  await page.emulateMedia({media:"print"});
  await expect(page.locator("nav")).toBeHidden();
  await expect(page.locator(".paperActions")).toBeHidden();
  await expect(page.locator(".vellum")).toContainText("Will you grow old with me");
});
test("the reply is an unsent email draft",async({page})=>{
  await page.goto("/contact/");
  await page.locator("textarea").fill("You & me? ♥");
  const link=await page.locator("a[href^='mailto:']").getAttribute("href");
  expect(new URL(link!).searchParams.get("body")).toContain("You & me? ♥");
});
for(const width of [320,390,768,1366])test("love-only pages fit "+width,async({page})=>{
  await page.setViewportSize({width,height:780});
  for(const path of ["/","/about/","/topics/","/cv/","/contact/","/projects/"]){
    expect((await page.goto(path))?.ok()).toBeTruthy();
    await page.evaluate(()=>document.fonts.ready);
    await expect(page.locator("body")).not.toContainText(/nepse|engineering|github|portfolio|career|linkedin/i);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth),path).toBeLessThanOrEqual(width);
  }
});
test("old finance, article and unrelated project routes are gone",async({request})=>{
  for(const path of ["/nepse/","/topics/career/","/universe/","/spaces/","/share/nepse/"])
    expect((await request.get(path)).status()).toBe(404);
});
