import { type TransformOrigin, type HTMLRenderState } from "motion-dom"
import type { Component } from "svelte"
import type { SvelteHTMLElements } from "svelte/elements"
import type { MotionProps } from "../../motion/types"
import type { HTMLElements } from "./supported-elements"

export type { TransformOrigin, HTMLRenderState }

export type ForwardRefComponent<_T, P extends Record<string, any>> = Component<P>

type AttributesWithoutMotionProps<Attributes> = {
    [K in Exclude<keyof Attributes, keyof MotionProps>]?: Attributes[K]
}

export type HTMLMotionProps<Tag extends keyof HTMLElements = "div"> =
    AttributesWithoutMotionProps<
        Tag extends keyof SvelteHTMLElements
            ? SvelteHTMLElements[Tag]
            : Record<string, any>
    > &
        MotionProps

export type HTMLMotionComponents = {
    [K in keyof HTMLElements]: Component<MotionProps & Record<string, any>>
}
