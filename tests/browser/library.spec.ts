import { test, expect, type Page } from "@playwright/test";
const youtubeMock = `
window.__mockPlayers = [];
window.YT = { Player: function(el, config) {
  var frame = document.createElement('iframe'); frame.title = 'YouTube video player'; frame.src = 'about:blank'; el.replaceWith(frame);
  var duration = 400, position = 0;
  var player = { videoId: null, loadVideoById(id) { this.videoId = id; position = 0; config.events.onStateChange({data:1}); }, cueVideoById(id) { this.videoId = id; }, playVideo() { config.events.onStateChange({data:1}); }, pauseVideo() { config.events.onStateChange({data:2}); }, seekTo(time) { position=time; }, setVolume() {}, getCurrentTime() { return position; }, getDuration() { return duration; }, destroy() { frame.remove(); }, end() { config.events.onStateChange({data:0}); } };
  window.__mockPlayers.push(player); setTimeout(()=>config.events.onReady(),10); return player;
} }; window.onYouTubeIframeAPIReady();`;
async function mockYouTube(page: Page) {
  await page.route("https://www.youtube.com/iframe_api", (route) =>
    route.fulfill({ contentType: "text/javascript", body: youtubeMock }),
  );
}
test("desktop library, filters, favourites and saved state", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "A collection for the heart." }),
  ).toBeVisible();
  await expect(page.locator(".category-card")).toHaveCount(9);
  await page.screenshot({
    path: "test-results/desktop-home.png",
    fullPage: true,
  });
  await page.getByRole("link", { name: "Search library", exact: true }).click();
  await page
    .getByRole("textbox", { name: "Search recitations" })
    .fill("Wakafa");
  await expect(page.locator(".track-row")).toHaveCount(3);
  await page.getByLabel("Filter by category").selectOption("tasbeeh");
  await expect(page.locator(".track-row")).toHaveCount(2);
  await page
    .locator(".track-row")
    .first()
    .getByRole("button", { name: /Save .* to favourites/ })
    .click();
  await page.getByRole("link", { name: "Favourites", exact: true }).click();
  await expect(page.locator(".track-row")).toHaveCount(1);
  await page.reload();
  await expect(page.locator(".track-row")).toHaveCount(1);
  await page.getByRole("button", { name: /Remove .* from favourites/ }).click();
  await expect(page.getByText("Keep the recitations you love.")).toBeVisible();
  await page
    .getByRole("button", { name: "Use dark mode", exact: true })
    .click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});
test("persistent iframe, queue auto-next, controls and reordering", async ({
  page,
}) => {
  await mockYouTube(page);
  await page.goto("/category/marsiya");
  await page
    .getByRole("button", { name: "Play all Marsiya", exact: true })
    .click();
  await expect(page.locator(".youtube-frame iframe")).toHaveCount(1);
  await expect(page.locator(".video-dock")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Expand video" })).toHaveCount(
    0,
  );
  await expect(
    page.getByRole("link", { name: "Open original recording", exact: true }),
  ).toBeVisible();
  expect(
    await page
      .locator(".youtube-frame iframe")
      .evaluate((el) => el.getBoundingClientRect().right < 0),
  ).toBe(true);
  await expect(
    page.getByRole("button", { name: "Pause", exact: true }),
  ).toBeVisible();
  const title = await page.locator(".current-title").innerText();
  await page.getByRole("link", { name: "Your queue", exact: true }).click();
  await expect(page.locator(".queue-row")).toHaveCount(20);
  await expect(page.locator(".current-title")).toHaveText(title);
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          (window as unknown as { __mockPlayers: unknown[] }).__mockPlayers
            .length,
      ),
    )
    .toBe(1);
  await page.evaluate(() =>
    (
      window as unknown as { __mockPlayers: { end: () => void }[] }
    ).__mockPlayers[0].end(),
  );
  await expect(page.locator(".current-title")).not.toHaveText(title);
  await page
    .getByRole("button", { name: "Next recording", exact: true })
    .click();
  const current = await page.locator(".current-title").innerText();
  await page
    .locator(".queue-row")
    .nth(2)
    .getByRole("button", { name: /Move .* up/ })
    .click();
  await expect(page.locator(".current-title")).toHaveText(current);
  await page
    .locator(".queue-row")
    .first()
    .getByRole("button", { name: /Remove .* from queue/ })
    .click();
  await expect(page.locator(".queue-row")).toHaveCount(19);
  await page.getByRole("button", { name: "Pause", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Play", exact: true }),
  ).toBeVisible();
});
test("mobile layout, navigation and recitation page", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(
    page.getByRole("button", { name: "Open navigation" }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: "test-results/mobile-home.png",
    fullPage: true,
  });
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("link", { name: "Search library", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Search the library" }),
  ).toBeVisible();
  await page
    .getByRole("textbox", { name: "Search recitations" })
    .fill("Dar-e Nabi");
  await page
    .getByRole("link", {
      name: "Dar-e Nabi Pe Pohachna Naseeb Ho Jaae",
      exact: true,
    })
    .click();
  await expect(
    page.getByRole("heading", {
      name: "Dar-e Nabi Pe Pohachna Naseeb Ho Jaae",
      exact: true,
    }),
  ).toBeVisible();
  await expect(
    page.getByText("A verified lyric transcript hasn’t been added", {
      exact: false,
    }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: "test-results/mobile-item.png",
    fullPage: true,
  });
});
