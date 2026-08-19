import { render } from "@testing-library/svelte"
import { visualElementStore } from "motion-dom"
import { nextFrame } from "../../../../gestures/__tests__/utils"
import LayoutIdPair from "./LayoutIdPair.svelte"

describe("layoutId", () => {
    test("shared layoutId nodes join the same projection stack", async () => {
        const { rerender, getByTestId } = render(LayoutIdPair, {
            props: { open: false },
        })
        await nextFrame()

        rerender({ open: true })
        await nextFrame()

        const lead = visualElementStore.get(getByTestId("b"))
        const follow = visualElementStore.get(getByTestId("a"))
        const stack = lead?.projection?.getStack()
        expect(stack?.members.length).toBe(2)
        expect(lead?.projection?.isLead()).toBe(true)
        expect(follow?.projection?.isLead()).toBe(false)
    })
})
