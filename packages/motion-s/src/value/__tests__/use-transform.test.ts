import { render } from "@testing-library/svelte"
import type { MotionValue } from "motion-dom"
import HookHarness from "../../__tests__/HookHarness.svelte"
import { useMotionValue } from "../use-motion-value.svelte"
import { useTransform } from "../use-transform.svelte"

describe("as function", () => {
    test("sets initial value", () => {
        let y: MotionValue<number>
        render(HookHarness, {
            props: {
                fn: () => {
                    const x = useMotionValue(100)
                    y = useTransform(x, (v) => -v)
                },
            },
        })
        expect(y!.get()).toBe(-100)
    })
})

describe("as function with multiple values", () => {
    test("sets initial value", () => {
        let z: MotionValue<number>
        render(HookHarness, {
            props: {
                fn: () => {
                    const x = useMotionValue(4)
                    const y = useMotionValue("5px")
                    z = useTransform(
                        [x, y],
                        ([latestX, latestY]: [number, string]) =>
                            latestX * parseFloat(latestY)
                    )
                },
            },
        })
        expect(z!.get()).toBe(20)
    })
})

describe("as input/output range", () => {
    test("sets initial value", () => {
        let opacity: MotionValue<number>
        render(HookHarness, {
            props: {
                fn: () => {
                    const x = useMotionValue(100)
                    opacity = useTransform(x, [0, 200], [0, 1])
                },
            },
        })
        expect(opacity!.get()).toBe(0.5)
    })
})
