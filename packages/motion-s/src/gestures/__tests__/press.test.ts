import { render } from "@testing-library/svelte"
import { motionValue } from "motion-dom"
import { motion } from "../../render/components/motion/proxy"
import { nextFrame, pointerDown, pointerUp } from "./utils"

describe("press", () => {
    test("press event listeners fire", async () => {
        const press = vi.fn()
        const { container } = render(motion.div, {
            props: { onTap: () => press() },
        })
        const el = container.querySelector("div")!
        pointerDown(el)
        pointerUp(el)
        await nextFrame()
        expect(press).toHaveBeenCalledTimes(1)
    })

    test("whileTap applied", async () => {
        const opacity = motionValue(0.5)
        const { container } = render(motion.div, {
            props: {
                initial: { opacity: 0.5 },
                whileTap: { opacity: 1 },
                transition: { type: false },
                style: { opacity },
            },
        })
        const el = container.querySelector("div")!
        await nextFrame()
        expect(opacity.get()).toBe(0.5)
        pointerDown(el)
        await nextFrame()
        expect(opacity.get()).toBe(1)
        pointerUp(el)
        await nextFrame()
        expect(opacity.get()).toBe(0.5)
    })
})
