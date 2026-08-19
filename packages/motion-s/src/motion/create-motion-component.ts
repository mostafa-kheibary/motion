import type { Component } from "svelte"
import Motion from "./Motion.svelte"
import { motionComponentSymbol } from "./utils/symbol"
import type { DOMMotionComponents } from "../render/dom/types"
import type { MotionProps } from "./types"

export interface MotionComponentOptions {
    forwardMotionProps?: boolean
    type?: "html" | "svg"
}

export type MotionComponentProps<Props> = {
    [K in Exclude<keyof Props, keyof MotionProps>]?: Props[K]
} & MotionProps

export type MotionComponent<T, P = Record<string, any>> =
    T extends keyof DOMMotionComponents
        ? DOMMotionComponents[T]
        : Component<MotionComponentProps<P>>

export function createMotionComponent<
    Props extends Record<string, any> = Record<string, any>,
    TagName extends keyof DOMMotionComponents | string = "div"
>(
    Component: TagName | string | Component<Props>,
    options?: MotionComponentOptions
): MotionComponent<TagName, Props> {
    function Created($$anchor: unknown, $$props: Record<string, unknown>) {
        $$props.is = Component
        if (options?.forwardMotionProps) {
            $$props.forwardMotionProps = true
        }
        return (Motion as any)($$anchor, $$props)
    }
    ;(Created as any)[motionComponentSymbol] = Component
    return Created as MotionComponent<TagName, Props>
}
