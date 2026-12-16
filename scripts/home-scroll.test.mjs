import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { chromium } from "playwright-core";

let browser;
before(async () => {
  browser = await chromium.launch({ channel: "chrome" });
});
after(() => browser?.close());

async function home(t, options = {}) {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    ...options,
  });
  t.after(() => page.close());
  page.setDefaultTimeout(5000);
  await page.goto(process.env.BASE_URL || "http://localhost:3000");
  await page.waitForFunction(() =>
    document.querySelector(".home-snap").style.getPropertyValue("--footer-h"),
  );
  await page.evaluate(() => document.fonts.ready);
  return page;
}

function atPort(page) {
  return page.waitForFunction(
    () =>
      Math.abs(document.querySelector("footer").getBoundingClientRect().top) <
        1 && !document.documentElement.hasAttribute("data-snap-glide"),
  );
}

function atTop(page) {
  return page.waitForFunction(
    () =>
      scrollY === 0 &&
      !document.documentElement.hasAttribute("data-snap-glide"),
  );
}

test("wheel and keyboard work repeatedly without clicking or bouncing", async (t) => {
  const page = await home(t);
  await page.keyboard.press("ArrowDown");
  await atPort(page);
  await page.mouse.wheel(0, 900);
  await page.mouse.wheel(0, -6);
  await page.waitForTimeout(400);
  await atPort(page);
  await page.mouse.wheel(0, -100);
  await atTop(page);
  await page.mouse.wheel(0, 100);
  await atPort(page);
  await page.keyboard.press("PageUp");
  await atTop(page);
});

test("smaller trackpad movements can reverse a larger flick mid-glide", async (t) => {
  const page = await home(t);
  await page.mouse.wheel(0, 160);
  await page.waitForFunction(
    () =>
      scrollY > 180 && document.documentElement.hasAttribute("data-snap-glide"),
  );
  for (const dy of [-10, -14, -12, -9]) await page.mouse.wheel(0, dy);
  await atTop(page);
  await page.mouse.wheel(0, 100);
  await atPort(page);
});

test("a swipe can turn the glide around without a tap", async (t) => {
  const page = await home(t, {
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, y) =>
    cdp.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: y == null ? [] : [{ x: 180, y }],
    });
  const swipe = async (start, step) => {
    await touch("touchStart", start);
    for (let i = 1; i <= 6; i++) await touch("touchMove", start + step * i);
    // Release from rest so native momentum doesn't skip the settling glide.
    await page.waitForTimeout(120);
    await touch("touchEnd");
  };
  await swipe(600, -36);
  await page.waitForFunction(() =>
    document.documentElement.hasAttribute("data-snap-glide"),
  );
  await swipe(200, 50);
  await page.waitForFunction(
    () =>
      document.querySelector(".home-port").getBoundingClientRect().top >=
      innerHeight - 1,
  );
  await swipe(600, -36);
  await atPort(page);
});

test("short screens can scroll through the copy without snapping", async (t) => {
  const page = await home(t, { viewport: { width: 360, height: 600 } });
  await page.mouse.wheel(0, 100);
  await page.waitForTimeout(450);
  assert.equal(await page.evaluate(() => scrollY), 100);
});

test("reduced motion leaves the scroll position under user control", async (t) => {
  const page = await home(t, { reducedMotion: "reduce" });
  await page.mouse.wheel(0, 120);
  await page.waitForTimeout(450);
  assert.equal(await page.evaluate(() => scrollY), 120);
});
