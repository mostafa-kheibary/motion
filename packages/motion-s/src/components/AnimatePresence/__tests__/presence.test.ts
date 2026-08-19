import { render } from "@testing-library/svelte"
import { fireEvent } from "@testing-library/dom"
import { motionValue } from "motion-dom"
import { nextFrame } from "../../../gestures/__tests__/utils"
import ShowPresence from "./ShowPresence.svelte"
import TogglePresence from "./TogglePresence.svelte"
import ClickPresence from "./ClickPresence.svelte"
import ListPresence from "./ListPresence.svelte"
import PlaygroundPresence from "./PlaygroundPresence.svelte"

describe("AnimatePresence", () => {
    test("enters to animate values", async () => {
        const opacity = motionValue(0)
        render(ShowPresence, { props: { show: true, opacity } })
        await nextFrame()
        expect(opacity.get()).toBe(1)
    })

    test("plays exit animation when show becomes false", async () => {
        const opacity = motionValue(0)
        const { rerender } = render(ShowPresence, {
            props: { show: true, opacity },
        })
        await nextFrame()
        expect(opacity.get()).toBe(1)
        rerender({ show: false, opacity })
        for (let i = 0; i < 5 && opacity.get() !== 0; i++) {
            await nextFrame()
        }
        expect(opacity.get()).toBe(0)
    })

    test("keeps exiting node mounted and animates opacity", async () => {
        const opacity = motionValue(1)
        const { rerender, queryByTestId } = render(TogglePresence, {
            props: { show: true, opacity },
        })
        await nextFrame()
        expect(opacity.get()).toBe(1)
        expect(queryByTestId("box")).toBeTruthy()

        rerender({ show: false, opacity })
        await nextFrame()

        expect(
            queryByTestId("box"),
            "exiting node should stay mounted"
        ).toBeTruthy()
        expect(opacity.get()).not.toBe(1)
        expect(opacity.get()).not.toBe(0)
    })

    test("click toggle keeps exiting node mounted", async () => {
        const opacity = motionValue(1)
        const { getByTestId, queryByTestId } = render(ClickPresence, {
            props: { opacity },
        })
        await nextFrame()
        expect(queryByTestId("box")).toBeTruthy()
        expect(opacity.get()).toBe(1)

        fireEvent.click(getByTestId("toggle"))
        await nextFrame()

        expect(
            queryByTestId("box"),
            "exiting node should stay mounted"
        ).toBeTruthy()
        expect(opacity.get()).toBeLessThan(1)
        expect(opacity.get()).toBeGreaterThan(0)
    })

    test("reuses the same DOM node while exiting", async () => {
        const opacity = motionValue(1)
        const { getByTestId } = render(ClickPresence, {
            props: { opacity },
        })
        await nextFrame()
        const el = getByTestId("box")

        fireEvent.click(getByTestId("toggle"))
        await nextFrame()

        expect(getByTestId("box")).toBe(el)
    })

    test("plays exit, not enter, and unmounts without a second update", async () => {
        const opacity = motionValue(1)
        const { queryByTestId, rerender } = render(ShowPresence, {
            props: { show: true, opacity },
        })
        await nextFrame()
        expect(opacity.get()).toBe(1)
        expect(queryByTestId("box")).toBeTruthy()

        rerender({ show: false, opacity })
        await nextFrame()
        expect(opacity.get()).toBe(0)

        for (let i = 0; i < 8 && queryByTestId("box"); i++) {
            await nextFrame()
        }
        expect(
            queryByTestId("box"),
            "should unmount after exit without another rerender"
        ).toBeNull()
    })

    test("exits the removed list item, not the last one", async () => {
        const { getByTestId, queryByTestId } = render(ListPresence, {
            props: { duration: 10 },
        })
        await nextFrame()

        fireEvent.click(getByTestId("remove-middle"))
        await nextFrame()

        expect(queryByTestId("item-1"), "removed item stays to exit").toBeTruthy()
        expect(getByTestId("item-1").style.opacity).not.toBe("1")
        expect(getByTestId("item-0").style.opacity).toBe("1")
        expect(getByTestId("item-2").style.opacity).toBe("1")
    })

    test("removes the exited list item, leaving its siblings", async () => {
        const { getByTestId, queryByTestId } = render(ListPresence, {
            props: { duration: 0.05 },
        })
        await nextFrame()

        fireEvent.click(getByTestId("remove-middle"))
        for (let i = 0; i < 30 && queryByTestId("item-1"); i++) {
            await nextFrame()
        }

        expect(queryByTestId("item-1")).toBeNull()
        expect(queryByTestId("item-0")).toBeTruthy()
        expect(queryByTestId("item-2")).toBeTruthy()
    })

    test("re-adding while exiting reuses the node and animates back in", async () => {
        const opacity = motionValue(1)
        const { getByTestId } = render(ClickPresence, {
            props: { opacity, duration: 0.5 },
        })
        await nextFrame()
        const box = getByTestId("box")

        fireEvent.click(getByTestId("toggle"))
        await nextFrame()
        expect(opacity.get()).toBeLessThan(1)

        fireEvent.click(getByTestId("toggle"))
        for (let i = 0; i < 60 && opacity.get() !== 1; i++) {
            await nextFrame()
        }

        expect(getByTestId("box"), "should reuse the exiting node").toBe(box)
        expect(opacity.get()).toBe(1)
    })

    test("hide plays exit values instead of re-entering", async () => {
        const opacity = motionValue(1)
        let mounts = 0
        const { getByTestId } = render(PlaygroundPresence, {
            props: { opacity, onBoxMount: () => mounts++ },
        })
        await nextFrame()
        for (let i = 0; i < 20 && opacity.get() !== 1; i++) {
            await nextFrame()
        }
        expect(mounts).toBe(1)
        expect(opacity.get()).toBe(1)

        fireEvent.click(getByTestId("toggle"))
        await nextFrame()
        const afterHide = opacity.get()
        expect(afterHide).toBeLessThan(1)
        await nextFrame()
        expect(opacity.get()).toBeLessThanOrEqual(afterHide)
        expect(mounts).toBe(1)
        expect(getByTestId("box")).toBeTruthy()
    })
})
