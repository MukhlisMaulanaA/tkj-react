const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const baseURL = process.env.BASE_URL || "http://localhost:4173";
const candidates = [
  process.env.CHROME_EXECUTABLE,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean);
const executablePath = candidates.find((file) => fs.existsSync(file));
const artifacts = path.resolve(__dirname, "../artifacts");
const report = {
  baseURL,
  routes: [],
  interactions: [],
  pageErrors: [],
  accessibility: [],
};
fs.mkdirSync(artifacts, { recursive: true });
let browser;

async function axeCheck(page, label) {
  await page.addScriptTag({ path: require.resolve("axe-core") });
  const result = await page.evaluate(() =>
    window.axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] },
    }),
  );
  report.accessibility.push({
    label,
    violations: result.violations.map((item) => ({
      id: item.id,
      targets: item.nodes.map((node) => node.target),
    })),
  });
  assert.equal(
    result.violations.length,
    0,
    label +
      ": " +
      JSON.stringify(
        result.violations.map((item) => ({
          id: item.id,
          targets: item.nodes.map((node) => node.target),
        })),
      ),
  );
}
async function loadPage(page, route) {
  await page.goto(baseURL + route, { waitUntil: "domcontentloaded" });
  await page.locator("main h1").waitFor();
  await page.evaluate(() => document.fonts.ready);
}
async function scrollThrough(page) {
  await page.evaluate(async () => {
    const root = document.documentElement;
    for (let top = 0; top < root.scrollHeight; top += 700) {
      window.scrollTo(0, top);
      await new Promise((resolve) => setTimeout(resolve, 40));
    }
    window.scrollTo(0, 0);
  });
}
async function assertImageLoaded(locator) {
  await locator.evaluate(async (image) => {
    if (!image.complete)
      await new Promise((resolve) => {
        image.addEventListener("load", resolve, { once: true });
        image.addEventListener("error", resolve, { once: true });
      });
  });
  assert(
    await locator.evaluate((image) => image.naturalWidth > 0),
    "Image must decode",
  );
}

(async () => {
  browser = await chromium.launch({ executablePath, headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  page.on("pageerror", (error) => report.pageErrors.push(error.message));
  for (const route of ["/", "/profile", "/products"]) {
    await loadPage(page, route);
    await scrollThrough(page);
    assert.equal(await page.locator("h1").count(), 1, route + " h1");
    assert.equal(await page.locator("footer").count(), 1, route + " footer");
    assert.equal(
      await page.locator(".animate-spin").count(),
      0,
      "No indefinite spinner",
    );
    const name = route === "/" ? "home" : route.slice(1);
    for (const width of [375, 768, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          ),
      );
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        ),
        false,
        route + " overflow at " + width,
      );
      report.routes.push({ route, width, horizontalOverflow: false, h1: 1 });
      if (width === 375 || width === 1440) {
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({
          path: path.join(artifacts, name + "-" + width + ".png"),
          fullPage: width === 1440,
        });
        await axeCheck(page, route + " @ " + width);
      }
    }
  }
  await loadPage(page, "/route-that-does-not-exist");
  assert.equal(new URL(page.url()).pathname, "/");
  report.interactions.push("Unknown routes redirect to Home");

  await loadPage(page, "/");
  const tabs = page.getByRole("tab");
  assert.equal(await tabs.count(), 8);
  const expectedScopes = [2, 6, 3, 6, 5, 6, 2, 2];
  for (let index = 0; index < 8; index++) {
    await tabs.nth(index).click();
    assert.equal(await tabs.nth(index).getAttribute("aria-selected"), "true");
    assert.equal(
      await page.locator(".service-scope li").count(),
      expectedScopes[index],
    );
    await assertImageLoaded(page.locator(".service-photo img"));
  }
  await tabs.first().focus();
  await page.keyboard.press("ArrowDown");
  assert.equal(await tabs.nth(1).getAttribute("aria-selected"), "true");
  await page.keyboard.press("End");
  assert.equal(await tabs.last().getAttribute("aria-selected"), "true");
  assert.match(
    await page.locator(".service-detail").innerText(),
    /Wave housing management/,
  );
  report.interactions.push(
    "All 8 services / 32 scope entries and keyboard selection",
  );

  assert.equal(await page.locator(".product-card").count(), 3);
  assert.equal(await page.locator(".client-logo").count(), 20);
  assert.deepEqual(
    await page.locator(".performance-grid strong").allTextContents(),
    ["123+", "30+", "43+", "34+"],
  );
  await page.locator(".product-action").first().click();
  await page.keyboard.press("Escape");
  assert(
    await page
      .locator(".product-action")
      .first()
      .evaluate((element) => element === document.activeElement),
  );
  report.interactions.push(
    "Home product detail entry point and focus restoration",
  );

  assert.equal(await page.locator(".gallery-item").count(), 9);
  await page
    .getByRole("button", { name: "Lihat Semua Proyek", exact: true })
    .click();
  assert.equal(await page.locator(".gallery-item").count(), 26);
  const galleryCount = {};
  for (const [label, count] of [
    ["HVAC & Ducting", 6],
    ["MEP & Industrial", 13],
    ["Telekomunikasi / Tower", 7],
  ]) {
    await page.getByRole("button", { name: label, exact: true }).click();
    assert.match(
      await page.locator(".gallery-count").innerText(),
      new RegExp("^" + count + " "),
    );
    galleryCount[label] = count;
  }
  await page.locator(".gallery-item button").first().click();
  await page.keyboard.press("ArrowLeft");
  assert.match(await page.locator(".lightbox-bottom").innerText(), /7 \/ 7/);
  await assertImageLoaded(page.locator(".lightbox-image img"));
  await axeCheck(page, "Gallery lightbox");
  await page.keyboard.press("Tab");
  assert(
    await page.evaluate(
      () => !!document.activeElement.closest('[role="dialog"]'),
    ),
  );
  await page.keyboard.press("Escape");
  assert(
    await page
      .locator(".gallery-item button")
      .first()
      .evaluate((element) => element === document.activeElement),
  );
  report.interactions.push({
    gallery: "9 initial / 26 expanded; filters, wraparound, focus, Escape",
    categories: galleryCount,
  });

  const pdf = await page.locator("a[download]").first().getAttribute("href");
  const pdfResponse = await context.request.head(new URL(pdf, baseURL).href);
  assert.equal(pdfResponse.status(), 200);
  assert.equal(Number(pdfResponse.headers()["content-length"]), 41296849);
  assert.match(pdfResponse.headers()["content-type"], /application\/pdf/);
  assert.equal(
    await page.locator('footer a[href="https://wa.me/6282125982221"]').count(),
    2,
  );
  assert.equal(await page.locator('footer a[href^="mailto:"]').count(), 2);
  assert.equal(
    await page.locator('footer a[href="tel:+6282125982221"]').count(),
    1,
  );
  const videoSource = await page.locator("video source").getAttribute("src");
  assert.equal(await page.locator("video").getAttribute("preload"), "none");
  const range = await context.request.get(new URL(videoSource, baseURL).href, {
    headers: { Range: "bytes=0-1023" },
  });
  assert.equal(range.status(), 206);
  assert.equal((await range.body()).length, 1024);
  await page.locator("video").dispatchEvent("error");
  assert(await page.getByRole("alert").isVisible());
  await page.getByRole("button", { name: "Coba Kembali", exact: true }).click();
  assert.equal(await page.locator("video").count(), 1);
  report.interactions.push(
    "PDF headers/size, canonical contact links, video range support and error recovery",
  );

  let submissions = 0;
  let responseStatus = 200;
  let submissionBody = "";
  let pendingRoute;
  await page.route("https://api.emailjs.com/**", async (route) => {
    submissions++;
    submissionBody = route.request().postData() || "";
    if (responseStatus === 200) pendingRoute = route;
    else
      await route.fulfill({
        status: responseStatus,
        contentType: "text/plain",
        body: "Test delivery failure",
      });
  });
  await page.locator("#name").fill("Procurement QA");
  await page.locator("#email").fill("invalid-email");
  await page.getByRole("button", { name: "Kirim Pesan", exact: true }).click();
  assert.equal(submissions, 0);
  assert.equal(
    await page.locator("#email").evaluate((element) => element.validity.valid),
    false,
  );
  await page.locator("#email").fill("qa@example.com");
  await page.locator("#message").fill("Automated test, intercepted locally.");
  const request = page.waitForRequest("https://api.emailjs.com/**");
  await page.getByRole("button", { name: "Kirim Pesan", exact: true }).click();
  await request;
  assert(
    await page
      .getByRole("button", { name: "Mengirim Pesan…", exact: true })
      .isDisabled(),
  );
  assert(pendingRoute);
  await pendingRoute.fulfill({
    status: 200,
    contentType: "text/plain",
    body: "OK",
  });
  await page.getByText("Pesan berhasil dikirim.", { exact: false }).waitFor();
  assert.equal(await page.locator("#name").inputValue(), "");
  assert.match(submissionBody, /Procurement QA/);
  assert.match(submissionBody, /template_imj0ijw/);
  responseStatus = 500;
  await page.locator("#name").fill("Retained input");
  await page.locator("#email").fill("qa@example.com");
  await page.locator("#message").fill("Keep this message");
  await page.getByRole("button", { name: "Kirim Pesan", exact: true }).click();
  await page.getByText("Pesan belum terkirim.", { exact: false }).waitFor();
  assert.equal(
    await page.locator("#message").inputValue(),
    "Keep this message",
  );
  assert.equal(submissions, 2);
  report.interactions.push(
    "EmailJS intercepted: email validation, pending state, success reset, failure retention; no actual emails",
  );

  await page.setViewportSize({ width: 375, height: 900 });
  await page
    .getByRole("button", { name: "Buka menu navigasi", exact: true })
    .click();
  await axeCheck(page, "Mobile navigation");
  await page.screenshot({ path: path.join(artifacts, "mobile-menu.png") });
  await page.keyboard.press("Escape");
  assert(
    await page
      .getByRole("button", { name: "Buka menu navigasi", exact: true })
      .evaluate((element) => element === document.activeElement),
  );
  await loadPage(page, "/profile");
  await page
    .getByRole("button", { name: "Buka menu navigasi", exact: true })
    .click();
  await page
    .getByRole("dialog")
    .getByRole("link", { name: "Layanan", exact: true })
    .click();
  await page.waitForURL("**/#services");
  assert.equal(await page.getByRole("dialog").count(), 0);
  assert(
    await page
      .locator("#services")
      .evaluate(
        (element) => Math.abs(element.getBoundingClientRect().top) < 230,
      ),
  );
  await tabs.first().focus();
  await page.keyboard.press("ArrowRight");
  assert.equal(await tabs.nth(1).getAttribute("aria-selected"), "true");
  report.interactions.push(
    "Mobile menu focus/Escape/navigation; cross-route hash scrolling; horizontal service keyboard",
  );

  await loadPage(page, "/products");
  assert.equal(await page.locator(".product-card").count(), 9);
  const imageCounts = [2, 2, 6, 4, 4, 3, 3, 4, 6];
  for (let index = 0; index < 9; index++) {
    await page.locator(".product-action").nth(index).click();
    const dialog = page.getByRole("dialog");
    assert.equal(
      await page.evaluate(() => document.body.style.overflow),
      "hidden",
    );
    if (index === 0) {
      assert.match(await dialog.innerText(), /24kg\/m3/);
      assert.match(await dialog.innerText(), /25mm/);
      await axeCheck(page, "Mobile product dialog");
      await page.screenshot({
        path: path.join(artifacts, "product-mobile-dialog.png"),
      });
    }
    for (let image = 0; image < imageCounts[index]; image++) {
      await assertImageLoaded(page.locator(".product-dialog-image img"));
      assert.match(
        await page.locator(".product-dialog .media-controls").innerText(),
        new RegExp(image + 1 + " / " + imageCounts[index]),
      );
      await page.keyboard.press("ArrowRight");
    }
    assert.match(
      await page.locator(".product-dialog .media-controls").innerText(),
      new RegExp("1 / " + imageCounts[index]),
    );
    await page.keyboard.press("Escape");
    assert.equal(await page.getByRole("dialog").count(), 0);
    assert(
      await page
        .locator(".product-action")
        .nth(index)
        .evaluate((element) => element === document.activeElement),
    );
  }
  report.interactions.push(
    "All 9 product dialogs / 34 images decode, cycle, preserve specs and restore focus",
  );
  assert.equal(report.pageErrors.length, 0, "No uncaught browser errors");
  fs.writeFileSync(
    path.join(artifacts, "verification.json"),
    JSON.stringify(report, null, 2),
  );
  console.log(
    JSON.stringify(
      {
        status: "PASS",
        viewportChecks: report.routes.length,
        accessibilityChecks: report.accessibility.length,
        interactionGroups: report.interactions.length,
        pageErrors: report.pageErrors,
        artifacts,
      },
      null,
      2,
    ),
  );
})()
  .catch((error) => {
    report.failure = error.stack;
    fs.writeFileSync(
      path.join(artifacts, "verification.json"),
      JSON.stringify(report, null, 2),
    );
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (browser) await browser.close();
  });

