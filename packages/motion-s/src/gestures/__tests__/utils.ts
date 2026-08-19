import { fireEvent } from "@testing-library/dom"
import { frame } from "motion-dom"

export async function nextFrame() {
    return new Promise<void>((resolve) => {
        frame.postRender(() => resolve())
    })
}

export function pointerEnter(element: Element, options?: Record<string, any>) {
    fireEvent.pointerEnter(
        element,
        new PointerEvent("pointerenter", {
            pointerType: "mouse",
            button: -1,
            ...options,
        } as any)
    )
}

export function pointerLeave(element: Element, options?: Record<string, any>) {
    fireEvent.pointerLeave(
        element,
        new PointerEvent("pointerleave", {
            pointerType: "mouse",
            button: -1,
            ...options,
        } as any)
    )
}

export function pointerDown(element: Element) {
    fireEvent.pointerDown(
        element,
        new PointerEvent("pointerdown", { isPrimary: true } as any)
    )
}

export function pointerUp(element: Element) {
    fireEvent.pointerUp(
        element,
        new PointerEvent("pointerup", { isPrimary: true } as any)
    )
}
