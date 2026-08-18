import type {
    AnyResolvedKeyframe,
    MotionNodeOptions,
    MotionValue,
    SVGPathProperties,
    TransformProperties,
} from "motion-dom"
import type { Snippet } from "svelte"

export type VariantLabels = string | string[]

export { SVGPathProperties, TransformProperties }

export type MotionValueString = MotionValue<string>
export type MotionValueNumber = MotionValue<number>
export type MotionValueAny = MotionValue<any>
export type AnyMotionValue =
    | MotionValueNumber
    | MotionValueString
    | MotionValueAny

type MotionValueHelper<T> = T | AnyMotionValue
type MakeMotionHelper<T> = {
    [K in keyof T]: MotionValueHelper<T[K]>
}

export type MakeMotion<T> = MakeMotionHelper<T>

export type MotionCSS = MakeMotion<
    Omit<
        import("csstype").Properties,
        "rotate" | "scale" | "perspective" | "x" | "y" | "z"
    >
>

export type MotionTransform = MakeMotion<TransformProperties>

type MotionSVGProps = MakeMotion<SVGPathProperties>

export interface MotionStyle
    extends MotionCSS,
        MotionTransform,
        MotionSVGProps {}

export interface MotionProps extends MotionNodeOptions {
    style?: MotionStyle | string
    children?: Snippet | MotionValueNumber | MotionValueString | string
    is?: string | any
    ref?:
        | MutableRefLike<HTMLElement | SVGElement | null>
        | ((node: HTMLElement | SVGElement | null) => void | (() => void))
}

interface MutableRefLike<T> {
    current: T
}
