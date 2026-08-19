import { expect, test } from "@playwright/test"

const height = (page: any, selector: string) =>
    page.$eval(selector, (element: Element) =>
        Math.round(element.getBoundingClientRect().height)
    )

/**
 * Samples the panel height every frame so we can tell a layout animation from
 * an instant jump — `toHaveCSS` style polling would retry until the animation
 * finished and never see the difference.
 */
const track = (page: any, ms: number) =>
    page.evaluate(async (duration: number) => {
        const panel = document.querySelector("#panel")!
        const heights: number[] = []
        const start = performance.now()
        while (performance.now() - start < duration) {
            await new Promise((resolve) => requestAnimationFrame(resolve))
            heights.push(Math.round(panel.getBoundingClientRect().height))
        }
        return heights
    }, ms)

const isBetween = (heights: number[]) =>
    heights.some((value) => value > 61 && value < 179)

test("animates the surrounding layout open and closed, repeatedly", async ({
    page,
}) => {
    await page.goto("/tests/layout-collapse")
    await page.waitForSelector("#panel")
    expect(await height(page, "#panel")).toBe(60)

    for (let cycle = 0; cycle < 2; cycle++) {
        await page.locator("#header").click()
        const opening = await track(page, 500)
        expect(isBetween(opening)).toBe(true)
        await page.waitForTimeout(800)
        expect(await height(page, "#panel")).toBe(180)

        await page.locator("#header").click()
        const closing = await track(page, 1200)
        expect(isBetween(closing)).toBe(true)
        // The panel must never collapse before the exit animation completes.
        expect(Math.min(...closing.slice(0, 10))).toBe(180)
        await page.waitForTimeout(400)
        expect(await height(page, "#panel")).toBe(60)
    }
})
