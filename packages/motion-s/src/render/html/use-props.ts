import {
    AnyResolvedKeyframe,
    buildHTMLStyles,
    isForcedMotionValue,
    isMotionValue,
    MotionValue,
} from "motion-dom"
import type { MotionProps } from "../../motion/types"
import { parseStyleProp } from "../dom/utils/parse-style"
import type { ResolvedValues } from "../types"
import { createHtmlRenderState } from "./utils/create-render-state"

export function copyRawValuesOnly(
    target: ResolvedValues,
    source: { [key: string]: AnyResolvedKeyframe | MotionValue },
    props: MotionProps
) {
    for (const key in source) {
        if (!isMotionValue(source[key]) && !isForcedMotionValue(key, props)) {
            target[key] = source[key] as AnyResolvedKeyframe
        }
    }
}

export function getHTMLProps(props: MotionProps, visualState: ResolvedValues) {
    const htmlProps: Record<string, any> = {}
    const styleProp = parseStyleProp(props.style)
    const style: ResolvedValues = {}

    copyRawValuesOnly(style, styleProp as any, props)

    const state = createHtmlRenderState()
    buildHTMLStyles(state, visualState, props.transformTemplate)
    Object.assign(style, state.vars, state.style)

    /**
     * `background` is a shorthand. If it's serialized into a style attribute
     * alongside `backgroundColor`, it resets the longhand and the color
     * animation never shows.
     */
    if (style.background != null && style.backgroundColor != null) {
        delete style.background
    }

    if (props.drag && props.dragListener !== false) {
        htmlProps.draggable = false
        style.userSelect =
            style.WebkitUserSelect =
            style.WebkitTouchCallout =
                "none"
        style.touchAction =
            props.drag === true
                ? "none"
                : `pan-${props.drag === "x" ? "y" : "x"}`
    }

    if (
        props.tabIndex === undefined &&
        (props.onTap || props.onTapStart || props.whileTap)
    ) {
        htmlProps.tabIndex = 0
    }

    htmlProps.style = style
    return htmlProps
}
