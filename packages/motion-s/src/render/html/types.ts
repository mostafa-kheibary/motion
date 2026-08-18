import { type TransformOrigin, type HTMLRenderState } from "motion-dom"
import type { MotionProps } from "../../motion/types"
import type { HTMLElements } from "./supported-elements"
import type { Component } from "svelte"

export type { TransformOrigin, HTMLRenderState }

export type ForwardRefComponent<T, P> = Component<P>

type AttributesWithoutMotionProps<Attributes> = {
    [K in Exclude<keyof Attributes, keyof MotionProps>]?: Attributes[K]
}

export type HTMLMotionProps<Tag extends keyof HTMLElements = "div"> =
    AttributesWithoutMotionProps<
        Tag extends keyof HTMLElementTagNameMap
            ? Partial<HTMLElementTagNameMap[Tag]>
            : Record<string, any>
    > &
        MotionProps

export type HTMLMotionComponents = {
    [K in keyof HTMLElements]: ForwardRefComponent<
        HTMLElements[K],
        HTMLMotionProps<K>
    >
}
