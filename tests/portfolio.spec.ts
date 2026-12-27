import { expect, test } from "@playwright/test";
import { messages } from "../content/messages";
import {
  projects,
  email,
  socials,
  featured,
  categories,
} from "../content/data";
const t = messages.es;
test.beforeEach(async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
});
test("navigation, language, metadata and CV", async ({ page, isMobile }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  if (isMobile) await page.locator(".menu").click();
  await page.locator('nav a[href="#skills"]').click();
  await expect(page).toHaveURL(/#skills$/);
  await page.getByText(t.cv).click();
  await expect(page.locator("output.cv-status")).toContainText(t.soon);
  await page.keyboard.press("Escape");
  await page.locator(".lang").click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.reload();
  await expect(page.locator(".detail li")).toHaveText(categories.flat());
  await page.getByRole("button", { name: messages.en.back }).click();
  await expect(page.locator(".detail")).toHaveCount(0);
  await expect(page.locator("meta[name=description]")).toHaveAttribute(
    "content",
    messages.en.tag,
  );
  await page.getByText(messages.en.more).click();
  await expect(page.locator(".detail")).toContainText(messages.en.growth);
  await page.getByRole("button", { name: messages.en.back }).click();
  await expect(page.getByText(messages.en.more)).toBeFocused();
  expect(errors).toEqual([]);
});
test("skills and projects", async ({ page, isMobile }) => {
  await expect(page.locator("#resumen-skills li")).toHaveText(featured);
  const icon = page.locator("#resumen-skills button[aria-label]").first();
  const name = icon.locator("span");
  await expect(name).toBeHidden();
  if (isMobile) await icon.tap();
  else await icon.hover();
  await expect(name).toBeVisible();
  await icon.focus();
  await page.keyboard.press("Escape");
  await expect(name).toBeHidden();
  await page.getByText(t.all).click();
  await expect(page.locator(".detail li")).toHaveText(categories.flat());
  await page.keyboard.press("Escape");
  const slider = page.locator(".carousel");
  await slider.press("ArrowRight");
  await expect(slider.locator("h3")).toHaveText(projects[1].name);
  await page.getByLabel(t.prev).click();
  await expect(slider.locator("h3")).toHaveText(projects[0].name);
  if (isMobile) {
    await slider.evaluate((el) => {
      function swipe(clientX: number) {
        return new Touch({ identifier: 1, target: el, clientX, clientY: 80 });
      }
      el.dispatchEvent(
        new TouchEvent("touchstart", { bubbles: true, touches: [swipe(260)] }),
      );
      el.dispatchEvent(
        new TouchEvent("touchend", {
          bubbles: true,
          changedTouches: [swipe(50)],
        }),
      );
    });
  } else await page.getByLabel(t.next).click();
  await page.getByText(t.details).click();
  await expect(page.locator(".detail")).toContainText(projects[1].name);
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: projects[0].name }).click();
  await expect(slider.locator("h3")).toHaveText(projects[0].name);
});
test("contact and pending information", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  for (const [name, url] of socials)
    await expect(
      page.locator(".social a").filter({ hasText: name }),
    ).toHaveAttribute("href", url);
  await expect(page.getByText(t.send)).toHaveAttribute(
    "href",
    "mailto:" + email,
  );
  await page.getByLabel(t.copy).click();
  await expect(page.locator("output")).toHaveText(t.copied);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(email);
  await expect(page.locator(".record h2")).toHaveText([t.pending, t.pending]);
});
test("responsive widths", async ({ page }) => {
  for (const width of [320, 390, 640, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 850 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
  }
});
test("HUD, depth and visibility", async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const hero = page.locator(".hero");
  const ring = page.locator("header .hud");
  await expect(hero).toHaveClass(/in-view/);
  await expect(ring).toHaveCSS("animation-play-state", "running");
  await expect(page.locator("header .logo img:first-child")).toHaveCSS(
    "transform",
    "none",
  );
  await expect(page.locator(".moon")).toHaveCSS("animation-name", "moonlight");
  await expect(page.locator(".near")).toHaveCSS(
    "display",
    isMobile ? "none" : "block",
  );
  await expect(page.locator(".veil")).toHaveCSS("animation-name", "wind");
  const arcs = page.locator(".energy .stream:visible");
  await expect(page.locator(".energy ellipse")).toHaveCount(0);
  await expect(page.locator(".energy .wing:visible")).toHaveCount(
    isMobile ? 8 : 16,
  );
  await expect(page.locator(".track-depth").first()).toHaveAttribute(
    "transform",
    /translate.+rotate.+scale/,
  );
  await expect(arcs).toHaveCount(isMobile ? 4 : 8);
  await expect(arcs.first()).toHaveCSS("animation-name", "trace");
  await expect(page.locator(".orbit").first()).toHaveCSS(
    "animation-name",
    "orbit",
  );
  await expect(page.locator(".still-city")).toBeHidden();
  await expect(page.locator(".skyline")).toHaveCSS("mask-image", /city-mask/);

  const layers = page.locator(
    ".veil, .moon, .orbit:visible, .stream:visible, .windows rect:visible",
  );
  const sample = () =>
    layers.evaluateAll((nodes) =>
      nodes.map((node) => {
        const style = getComputedStyle(node);
        return [style.transform, style.strokeDashoffset, style.opacity].join(
          " ",
        );
      }),
    );
  const initial = await sample();
  await expect
    .poll(async () => {
      const frame = await sample();
      return frame.every((style, i) => style !== initial[i]);
    })
    .toBe(true);
  const avatar = page.locator(".avatar img");
  const bounds = await avatar.boundingBox();
  const header = await page.locator("header").boundingBox();
  expect(bounds!.y).toBeGreaterThanOrEqual(header!.height);
  if (!isMobile) {
    await page.mouse.move(260, 225);
    await expect
      .poll(() => hero.evaluate((e) => e.style.getPropertyValue("--depth")))
      .not.toBe("");
  }
  if (!isMobile) await page.setViewportSize({ width: 1280, height: 540 });
  await page.evaluate(() =>
    window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
  );
  await expect(page.locator(".moon")).toHaveCSS(
    "animation-play-state",
    "paused",
  );
  await expect(arcs.first()).toHaveCSS("animation-play-state", "paused");
  await expect(page.locator("footer .hud")).toHaveCSS(
    "animation-play-state",
    "running",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(ring).toHaveCSS("animation-name", "none");
  await expect(page.locator(".dust")).toBeHidden();
  await expect(page.locator(".energy").first()).toBeHidden();
  await expect(page.locator(".veil")).toBeHidden();
  await expect(page.locator(".still-city")).toBeVisible();
  await expect(avatar).toHaveCSS("transform", "none");
});
test("full sections share the document and restore the overview", async ({
  page,
}) => {
  const trigger = page
    .locator("#resumen-skills")
    .getByRole("button", { name: t.all });
  await trigger.scrollIntoViewIfNeeded();
  const start = await page.evaluate(() => scrollY);
  await trigger.click();
  await expect(page.locator(".detail h1")).toBeFocused();
  await expect(page.locator(".hero")).toBeHidden();
  await expect(page.locator("dialog")).toHaveCount(0);
  expect(
    await page.locator(".detail").evaluate((el) => el.clientWidth),
  ).toBeGreaterThan(page.viewportSize()!.width * 0.9);
  await page.goBack();
  await expect(trigger).toBeFocused();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(start, 0);
  await page.goForward();
  await expect(page.locator(".detail li")).toHaveText(categories.flat());
  await page.keyboard.press("Escape");
  await expect(trigger).toBeVisible();
  await page.getByText(t.details).click();
  await page.locator(".choices button").last().click();
  await expect(page.locator(".case-study h2")).toHaveText(projects[1].name);
  await page.reload();
  await expect(page.locator(".case-study h2")).toHaveText(projects[1].name);
  await page.getByRole("button", { name: t.back }).click();
  await expect(page.locator(".hero")).toBeVisible();
});
