import { expect, test } from "@playwright/test"

const opacity = (page: any, selector: string) =>
    page.$eval(selector, (element: Element) =>
        Number(getComputedStyle(element).opacity)
    )

test("exits the tapped list item, not the last one", async ({ page }) => {
    await page.goto("/tests/presence-list")
    await expect(page.locator("#item-b")).toHaveCSS("opacity", "1")

    const box = await page.locator("#item-b").boundingBox()

    await page.locator("#item-b").click()
    await page.waitForTimeout(150)

    // The tapped item is the one fading out, and it stays in place while it does.
    const exiting = await opacity(page, "#item-b")
    expect(exiting).toBeGreaterThan(0)
    expect(exiting).toBeLessThan(1)
    expect(await opacity(page, "#item-a")).toBe(1)
    expect(await opacity(page, "#item-c")).toBe(1)
    expect((await page.locator("#item-b").boundingBox())?.x).toBe(box?.x)

    await expect(page.locator("#item-b")).toHaveCount(0)
    await expect(page.locator("#item-a")).toHaveCount(1)
    await expect(page.locator("#item-c")).toHaveCount(1)
})
