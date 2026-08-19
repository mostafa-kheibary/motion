import type { Component } from "svelte"
import type { SVGAttributes } from "svelte/elements"
import type { MakeMotion, MotionProps } from "../../motion/types"
import type { HTMLRenderState } from "../html/types"
import type { ResolvedValues } from "../types"
import type { SVGElements } from "./supported-elements"

export interface SVGRenderState extends HTMLRenderState {
    attrs: ResolvedValues
}

type SVGAttributesWithoutMotionProps<T extends EventTarget> = {
    [K in Exclude<keyof SVGAttributes<T>, keyof MotionProps>]?: SVGAttributes<T>[K]
}

export type SVGAttributesAsMotionValues<T extends EventTarget = SVGElement> =
    MakeMotion<SVGAttributesWithoutMotionProps<T>>

export interface SVGMotionProps<T extends EventTarget = SVGElement>
    extends SVGAttributesAsMotionValues<T>,
        MotionProps {}

export type SVGMotionComponents = {
    [K in SVGElements]: Component<MotionProps & Record<string, any>>
}
