import { expect, test } from "@playwright/test";

test("preserves toolbar colors and centers control contents", async ({
  page,
}) => {
  await page.goto("/out");
  const toolbar = page.locator("form");
  await expect(
    toolbar.getByRole("button", { name: "Search", exact: true }),
  ).toBeVisible();

  const offsets = await toolbar.getByRole("button").evaluateAll((buttons) =>
    buttons.map((button) => {
      const control = button.getBoundingClientRect();
      const child = button.querySelector("svg, span");
      const range = document.createRange();
      range.selectNodeContents(button);
      const content = child
        ? child.getBoundingClientRect()
        : range.getBoundingClientRect();
      return {
        horizontal:
          content.x + content.width / 2 - (control.x + control.width / 2),
        vertical:
          content.y + content.height / 2 - (control.y + control.height / 2),
      };
    }),
  );
  for (const offset of offsets) {
    expect(Math.abs(offset.horizontal)).toBeLessThan(1);
    expect(Math.abs(offset.vertical)).toBeLessThan(1);
  }
  await expect(toolbar.locator("..")).toHaveScreenshot("toolbar.png", {
    animations: "disabled",
  });
});
