import { expect, test } from "@playwright/test";

test("converts ANSI logs, searches, navigates errors, and restores shared input", async ({
  page,
  isMobile,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const logs =
    "Build started\n\u001b[31merror: example failure\u001b[0m\nBuild finished";

  await page.goto("/");
  await expect(page).toHaveTitle("Log Beautifier");
  await page
    .getByPlaceholder("Paste your log here", { exact: false })
    .fill(logs);
  await expect(page).toHaveURL(/\/#.+/);
  const sharedUrl = page.url();
  await page.getByRole("button", { name: "Convert" }).click();
  await expect(page).toHaveURL(/\/out#.+/);
  await expect(page.locator(".xterm-screen")).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(page.viewportSize()!.width);

  await page
    .getByRole("textbox", { name: "Search logs" })
    .fill("example failure");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await expect
    .poll(() =>
      page.locator(".xterm-helper-textarea").evaluate((element) => {
        const clipboardData = new DataTransfer();
        element.dispatchEvent(
          new ClipboardEvent("copy", { bubbles: true, clipboardData }),
        );
        return clipboardData.getData("text/plain");
      }),
    )
    .toBe("example failure");
  await page.getByRole("button", { name: "Scroll to next error" }).click();
  await expect(page.locator(".xterm-decoration").first()).toBeVisible();
  if (isMobile) {
    await expect(page.locator(".xterm-rows")).toContainText("example failure");
  }
  await page.screenshot({
    path: test.info().outputPath("converted-logs.png"),
    fullPage: true,
  });

  await page.getByRole("button", { name: "Scroll to top" }).click();
  await page.getByRole("button", { name: "Scroll to bottom" }).click();

  await page.reload();
  await expect(page.locator(".xterm-screen")).toBeVisible();
  await page.getByRole("button", { name: "Back", exact: true }).click();
  await expect(
    page.getByPlaceholder("Paste your log here", { exact: false }),
  ).toHaveValue(/example failure/);
  await page.goto(sharedUrl);
  await expect(
    page.getByPlaceholder("Paste your log here", { exact: false }),
  ).toHaveValue(/example failure/);
  expect(errors).toEqual([]);
});
