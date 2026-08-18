import { expect, test } from "@playwright/test"

test("animateMini() correctly runs an animation", async ({ page }) => {
    await page.goto("/tests/animate-style")

    const box = page.locator("#box")
    await expect(box).toHaveCSS("width", "200px")
})
