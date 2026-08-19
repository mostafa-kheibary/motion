import { expect, test } from "@playwright/test"

test("hides the source element while the shared element is lead", async ({
    page,
}) => {
    await page.goto("/tests/presence-layout-id")
    await expect(page.locator("#swatch-0")).toHaveCSS("opacity", "1")

    await page.locator("#swatch-0").click()
    await page.waitForTimeout(1000)

    expect((await page.locator("#modal").boundingBox())?.width).toBe(200)
    await expect(page.locator("#swatch-0")).toHaveCSS("opacity", "0")
    await expect(page.locator("#swatch-1")).toHaveCSS("opacity", "1")
})

test("restores the source element and can be reopened", async ({ page }) => {
    await page.goto("/tests/presence-layout-id")

    await page.locator("#swatch-0").click()
    await page.waitForTimeout(1000)

    await page.locator("#overlay").click({ position: { x: 10, y: 10 } })
    await expect(page.locator("#overlay")).toHaveCount(0)
    await page.waitForTimeout(500)

    await expect(page.locator("#swatch-0")).toHaveCSS("opacity", "1")
    expect((await page.locator("#swatch-0").boundingBox())?.width).toBe(60)

    await page.locator("#swatch-1").click()
    await page.waitForTimeout(1000)

    expect((await page.locator("#modal").boundingBox())?.width).toBe(200)
    await expect(page.locator("#swatch-1")).toHaveCSS("opacity", "0")
    await expect(page.locator("#swatch-0")).toHaveCSS("opacity", "1")
})

test("can reopen the same element after it has exited", async ({ page }) => {
    await page.goto("/tests/presence-layout-id")

    for (let i = 0; i < 2; i++) {
        await page.locator("#swatch-0").click()
        await page.waitForTimeout(1000)

        expect((await page.locator("#modal").boundingBox())?.width).toBe(200)
        await expect(page.locator("#swatch-0")).toHaveCSS("opacity", "0")

        await page.locator("#overlay").click({ position: { x: 10, y: 10 } })
        await expect(page.locator("#overlay")).toHaveCount(0)
        await page.waitForTimeout(500)

        await expect(page.locator("#swatch-0")).toHaveCSS("opacity", "1")
        expect((await page.locator("#swatch-0").boundingBox())?.width).toBe(60)
    }
})
