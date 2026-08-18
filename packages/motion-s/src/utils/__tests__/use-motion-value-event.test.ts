import { render } from "@testing-library/svelte"
import HookHarness from "../../__tests__/HookHarness.svelte"
import { useMotionValue } from "../../value/use-motion-value.svelte"
import { useMotionValueEvent } from "../use-motion-value-event.svelte"

describe("useMotionValueEvent", () => {
    test("useMotionValueEvent infers type for change callback", () => {
        render(HookHarness, {
            props: {
                fn: () => {
                    const x = useMotionValue(0)
                    useMotionValueEvent(x, "change", (latest) => latest / 2)
                },
            },
        })
    })

    test("fires change callbacks", () => {
        const onChange = vi.fn()
        render(HookHarness, {
            props: {
                fn: () => {
                    const x = useMotionValue(0)
                    useMotionValueEvent(x, "change", onChange)
                    x.set(10)
                },
            },
        })
        expect(onChange).toHaveBeenCalled()
        expect(onChange.mock.calls[0][0]).toBe(10)
    })
})
