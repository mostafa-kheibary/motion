import { render } from "@testing-library/svelte"
import { motionValue, type MotionValue } from "motion-dom"
import HookHarness from "../../__tests__/HookHarness.svelte"
import { useMotionValue } from "../use-motion-value.svelte"

describe("useMotionValue", () => {
    test("sets initial value", () => {
        let x: MotionValue<number>
        render(HookHarness, {
            props: {
                fn: () => {
                    x = useMotionValue(100)
                },
            },
        })
        expect(x!.get()).toBe(100)
    })

    test("can be set manually", () => {
        let x: MotionValue<number>
        render(HookHarness, {
            props: {
                fn: () => {
                    x = useMotionValue(100)
                    x.set(500)
                },
            },
        })
        expect(x!.get()).toBe(500)
    })

    test("fires callbacks", () => {
        const onChange = vi.fn()
        render(HookHarness, {
            props: {
                fn: () => {
                    const x = useMotionValue(100)
                    x.on("change", onChange)
                    x.set(500)
                },
            },
        })
        expect(onChange).toHaveBeenCalled()
    })

    test("returns a stable MotionValue instance", () => {
        const a = motionValue(0)
        render(HookHarness, {
            props: {
                fn: () => {
                    const x = useMotionValue(100)
                    expect(x).not.toBe(a)
                    expect(typeof x.get).toBe("function")
                    expect(typeof x.set).toBe("function")
                },
            },
        })
    })
})
