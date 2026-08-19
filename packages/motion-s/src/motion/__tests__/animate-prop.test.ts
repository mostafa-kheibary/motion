import { render } from "@testing-library/svelte"
import { motionValue } from "motion-dom"
import { motion } from "../../render/components/motion/proxy"
import { nextFrame, pointerDown, pointerUp } from "../../gestures/__tests__/utils"
import ToggleAnimate from "./ToggleAnimate.svelte"
import StyleAnimateExample from "./StyleAnimateExample.svelte"

describe("animate prop as object", () => {
    test("animates to set prop", async () => {
        const x = motionValue(0)
        render(motion.div, {
            props: {
                animate: { x: 20 },
                style: { x },
                transition: { type: false },
            },
        })
        await nextFrame()
        expect(x.get()).toBe(20)
    })

    test("updates when animate target object changes", async () => {
        const x = motionValue(0)
        const { rerender } = render(ToggleAnimate, {
            props: { x, on: false },
        })
        await nextFrame()
        expect(x.get()).toBe(0)

        rerender({ x, on: true })
        await nextFrame()
        expect(x.get()).toBe(100)
    })

    test("updates when animate is rerendered on motion.div", async () => {
        const x = motionValue(0)
        const { rerender } = render(motion.div, {
            props: {
                animate: { x: 0 },
                style: { x },
                transition: { type: false },
            },
        })
        await nextFrame()
        expect(x.get()).toBe(0)

        rerender({
            animate: { x: 100 },
            style: { x },
            transition: { type: false },
        })
        await nextFrame()
        expect(x.get()).toBe(100)
    })

    test("tapping updates animate target styles", async () => {
        const { container } = render(StyleAnimateExample)
        const el = container.querySelector("#box") as HTMLElement
        await nextFrame()

        pointerDown(el)
        pointerUp(el)
        await nextFrame()
        await nextFrame()

        expect(
            {
                transform: el.style.transform,
                style: el.getAttribute("style"),
                backgroundColor: el.style.backgroundColor,
                borderRadius: el.style.borderRadius,
            },
            "after tap"
        ).toEqual({
            transform: expect.stringContaining("scale(1.2)"),
            style: expect.anything(),
            backgroundColor: expect.anything(),
            borderRadius: expect.anything(),
        })
        expect(el.style.transform).toContain("rotate(90deg)")
    })
})
