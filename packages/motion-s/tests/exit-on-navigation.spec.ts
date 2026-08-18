import { expect, test } from "@playwright/test"

/**
 * An `AnimatePresence` only animates children removed while it is still
 * mounted. When the page around it goes away — a route change — its children
 * should leave with it instead of being held in the DOM by an exit animation.
 */
test("does not run exit animations when the page itself unmounts", async ({
    page,
}) => {
    await page.goto("/")
    await page
        .getByRole("link", { name: "animate-presence", exact: true })
        .click()
    await expect(page.locator(".wrap")).toHaveCount(1)
    await page.waitForTimeout(500)

    await page.evaluate(() => history.back())
    await page.waitForTimeout(50)

    /**
     * Counted once rather than with a retrying assertion — an exit animation
     * would let this reach zero eventually, which is exactly the bug.
     */
    expect(await page.locator(".wrap").count()).toBe(0)
})
