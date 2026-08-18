import type { MakeMotion, MotionProps } from "../../motion/types"
import type { ForwardRefComponent, HTMLRenderState } from "../html/types"
import type { ResolvedValues } from "../types"
import type { SVGElements } from "./supported-elements"
import type { SVGAttributes } from "svelte/elements"

export interface SVGRenderState extends HTMLRenderState {
    attrs: ResolvedValues
}

type SVGAttributesWithoutMotionProps<T> = {
    [K in Exclude<keyof SVGAttributes<T>, keyof MotionProps>]?: SVGAttributes<T>[K]
}

export type SVGAttributesAsMotionValues<T> = MakeMotion<
    SVGAttributesWithoutMotionProps<T>
>

export interface SVGMotionProps<T>
    extends SVGAttributesAsMotionValues<T>,
        MotionProps {}

export type SVGMotionComponents = {
    [K in SVGElements]: ForwardRefComponent<
        SVGElement,
        SVGMotionProps<SVGElement>
    >
}
