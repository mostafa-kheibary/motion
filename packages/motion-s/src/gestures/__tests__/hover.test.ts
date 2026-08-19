import { render } from "@testing-library/svelte"
import { motionValue } from "motion-dom"
import { motion } from "../../render/components/motion/proxy"
import { nextFrame, pointerEnter, pointerLeave } from "./utils"

describe("hover", () => {
    test("hover event listeners fire", async () => {
        const hoverIn = vi.fn()
        const hoverOut = vi.fn()
        const { container } = render(motion.div, {
            props: {
                onHoverStart: hoverIn,
                onHoverEnd: hoverOut,
            },
        })
        const el = container.querySelector("div")!
        pointerEnter(el)
        pointerLeave(el)
        await nextFrame()
        expect(hoverIn).toHaveBeenCalledTimes(1)
        expect(hoverOut).toHaveBeenCalledTimes(1)
    })

    test("whileHover applied", async () => {
        const opacity = motionValue(1)
        const { container } = render(motion.div, {
            props: {
                whileHover: { opacity: 0 },
                transition: { type: false },
                style: { opacity },
            },
        })
        pointerEnter(container.querySelector("div")!)
        await nextFrame()
        expect(opacity.get()).toBe(0)
    })
})
