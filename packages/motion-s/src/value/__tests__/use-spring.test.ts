import { render } from "@testing-library/svelte"
import { motionValue } from "motion-dom"
import HookHarness from "../../__tests__/HookHarness.svelte"
import { useSpring } from "../use-spring.svelte"

describe("useSpring types", () => {
    test("can create a motion value from a number", () => {
        render(HookHarness, {
            props: {
                fn: () => {
                    const x = useSpring(0)
                    expect(x.get()).toBe(0)
                },
            },
        })
    })

    test("can create a motion value from a string with a unit", () => {
        render(HookHarness, {
            props: {
                fn: () => {
                    const x = useSpring("0%")
                    expect(x.get()).toBe("0%")
                },
            },
        })
    })

    test("can create a motion value from a number motion value", () => {
        render(HookHarness, {
            props: {
                fn: () => {
                    const source = motionValue(0)
                    const x = useSpring(source)
                    expect(x.get()).toBe(0)
                },
            },
        })
    })

    test("can create a motion value from a string motion value with a unit", () => {
        render(HookHarness, {
            props: {
                fn: () => {
                    const source = motionValue("0%")
                    const x = useSpring(source)
                    expect(x.get()).toBe("0%")
                },
            },
        })
    })
})
