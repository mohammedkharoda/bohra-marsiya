// Optional live-network smoke test. Uses a fresh isolated headless browser profile.
import { chromium } from "@playwright/test";
const browser = await chromium.launch({
  headless: true,
  channel: process.env.PLAYWRIGHT_CHANNEL || "msedge",
});
const page = await browser.newPage();
try {
  await page.goto(
    `${process.env.TEST_BASE_URL || "http://localhost:3000"}/item/tasbeeh-001`,
  );
  await page
    .getByRole("button", { name: "Play recitation", exact: true })
    .click();
  await page.getByRole("slider", { name: "Volume", exact: true }).fill("0");
  await page.waitForFunction(
    () =>
      Number(
        document.querySelector('input[aria-label="Seek recording"]')?.value,
      ) > 3 || !!document.querySelector(".player-error"),
    undefined,
    { timeout: 35000 },
  );
  const result = await page.evaluate(() => ({
    position: document.querySelector('input[aria-label="Seek recording"]')
      ?.value,
    duration: document.querySelector('input[aria-label="Seek recording"]')?.max,
    error: document.querySelector(".player-error")?.textContent ?? null,
    iframe: document
      .querySelector(".youtube-frame iframe")
      ?.getAttribute("src"),
  }));
  console.log(JSON.stringify(result, null, 2));
  await page.screenshot({ path: "test-results/live-youtube.png" });
  if (result.error || !(Number(result.position) > 3)) process.exitCode = 1;
} finally {
  await browser.close();
}
