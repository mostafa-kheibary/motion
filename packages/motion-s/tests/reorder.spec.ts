import { expect, test } from "@playwright/test"

const texts = (page: any) =>
    page.$$eval("li", (elements: Element[]) =>
        elements.map((element) => element.textContent?.trim())
    )

test("swapped items animate to their new position", async ({ page }) => {
    await page.goto("/tests/reorder-list")
    await page.waitForSelector("#item-a")

    expect(await texts(page)).toEqual(["a", "b", "c"])

    const box = (await page.locator("#item-a").boundingBox())!
    const x = box.x + box.width / 2
    const y = box.y + box.height / 2

    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x, y + 5)

    let displaced = false
    for (let i = 1; i <= 10; i++) {
        await page.mouse.move(x, y + 5 + i * 8)
        await page.waitForTimeout(40)

        /**
         * Once the swap happens the displaced item should be mid-flight
         * towards its new slot rather than already sitting in it.
         */
        const b = await page.$eval("#item-b", (element: HTMLElement) => ({
            transform: element.style.transform,
            y: Math.round(element.getBoundingClientRect().y),
        }))
        if (b.transform && b.transform !== "none") displaced = true
    }

    expect(displaced).toBe(true)

    await page.mouse.up()
    await page.waitForTimeout(800)

    expect(await texts(page)).toEqual(["b", "a", "c"])
    expect(
        await page.$eval(
            "#item-b",
            (element: HTMLElement) => element.style.transform || "none"
        )
    ).toBe("none")
})
