import { render } from "@testing-library/svelte"
import { motionValue, visualElementStore } from "motion-dom"
import { motion } from "../../render/components/motion/proxy"
import { nextFrame } from "../../gestures/__tests__/utils"
import NestedVariants from "./NestedVariants.svelte"
import ToggleVariants from "./ToggleVariants.svelte"

describe("variants", () => {
    test("animates to set variant", async () => {
        const x = motionValue(0)
        const { container } = render(motion.div, {
            props: {
                animate: "visible",
                variants: {
                    visible: { x: 100, transition: { type: false } },
                },
                style: { x },
            },
        })
        await nextFrame()
        expect(container.querySelector("div")).toBeTruthy()
        expect(x.get()).toBe(100)
    })

    test("child is linked to parent variant tree", () => {
        const x = motionValue(0)
        const { container } = render(NestedVariants, { props: { x } })
        const parent = container.querySelector("div")!
        const child = parent.querySelector("div")!
        const parentVE = visualElementStore.get(parent)
        const childVE = visualElementStore.get(child)
        expect(childVE, "child visual element").toBeTruthy()
        expect(parentVE, "parent visual element").toBeTruthy()
        expect(childVE!.parent).toBe(parentVE)
        expect(parentVE!.variantChildren?.has(childVE!)).toBe(true)
    })

    test("child animates to set variant", async () => {
        const x = motionValue(0)
        render(NestedVariants, { props: { x } })
        await nextFrame()
        expect(x.get()).toBe(50)
    })

    test("child updates when parent variant label changes", async () => {
        const x = motionValue(0)
        const { rerender } = render(ToggleVariants, {
            props: { x, label: "a" },
        })
        await nextFrame()
        expect(x.get()).toBe(0)
        rerender({ x, label: "b" })
        await nextFrame()
        expect(x.get()).toBe(100)
    })
})
