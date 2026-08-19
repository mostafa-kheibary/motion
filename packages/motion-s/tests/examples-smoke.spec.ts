import { test, expect } from "@playwright/test"

const ENDPOINT =
    "http://127.0.0.1:7940/ingest/7bc62766-92e4-4568-be36-eda592c8c1b2"

async function report(data: Record<string, unknown>) {
    await fetch(ENDPOINT, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-Debug-Session-Id": "402c65",
        },
        body: JSON.stringify({
            sessionId: "402c65",
            runId: "post-fix",
            timestamp: Date.now(),
            ...data,
        }),
    }).catch(() => {})
}

test("every playground example loads", async ({ page }) => {
    test.setTimeout(360_000)
    await page.goto("/", { waitUntil: "domcontentloaded" })
    await page.waitForSelector('a[href^="/examples/"]', { timeout: 30_000 })
    const hrefs = await page.$$eval('a[href^="/examples/"]', (anchors) =>
        anchors.map((anchor) => anchor.getAttribute("href") || "")
    )
    await report({
        hypothesisId: "D",
        location: "examples-smoke.spec.ts",
        message: "catalog links",
        data: { count: hrefs.length },
    })
    expect(hrefs.length).toBeGreaterThan(50)

    const failures: { href: string; reason: string }[] = []
    for (const href of hrefs) {
        const errors: string[] = []
        const onError = (error: Error) => {
            if (errors.length < 5) errors.push(error.message.slice(0, 240))
        }
        page.on("pageerror", onError)
        try {
            const response = await page.goto(href!, {
                waitUntil: "domcontentloaded",
                timeout: 15_000,
            })
            await page.waitForSelector(
                '[data-example-status="ready"], [data-example-status="error"], [data-example-status="missing"]',
                { timeout: 15_000, state: "attached" }
            )
            page.off("pageerror", onError)
            const status = response?.status() ?? 0
            const body = status >= 400 ? await response?.text() : ""
            const compileError = body?.match(/<\/title>/)
                ? body.match(/<title>([^<]+)<\/title>/)?.[1]
                : ""
            const statusAttr = await page
                .locator("[data-example-status]")
                .first()
                .getAttribute("data-example-status")
            const text = await page.locator("body").innerText()
            const reason = [
                status >= 400 ? `status ${status}` : "",
                compileError || "",
                errors.join(" | "),
                statusAttr && statusAttr !== "ready"
                    ? `${statusAttr}: ${text.slice(0, 400)}`
                    : "",
                /Failed to load example|Unknown example|Internal Error/.test(text)
                    ? text.slice(0, 400)
                    : "",
            ]
                .filter(Boolean)
                .join(" — ")
            if (reason) failures.push({ href: href!, reason })
            await report({
                hypothesisId: reason ? "A" : "D",
                location: "examples-smoke.spec.ts",
                message: reason ? "example failed" : "example loaded",
                data: { href, status, reason, errors },
            })
        } catch (error) {
            page.off("pageerror", onError)
            const reason = error instanceof Error ? error.message : String(error)
            failures.push({ href: href!, reason })
            await report({
                hypothesisId: "A",
                location: "examples-smoke.spec.ts",
                message: "example failed",
                data: { href, reason, errors },
            })
        }
    }

    await report({
        hypothesisId: "A",
        location: "examples-smoke.spec.ts",
        message: "smoke summary",
        data: { total: hrefs.length, failed: failures.length, failures },
    })
    expect(failures, JSON.stringify(failures, null, 2)).toEqual([])
})
