import { buildSVGAttrs, isSVGTag } from "motion-dom"
import type { MotionProps } from "../../motion/types"
import { parseStyleProp } from "../dom/utils/parse-style"
import { copyRawValuesOnly } from "../html/use-props"
import type { ResolvedValues } from "../types"
import { createSvgRenderState } from "./utils/create-render-state"

export function getSVGProps(
    props: MotionProps,
    visualState: ResolvedValues,
    Component: string | any
) {
    const state = createSvgRenderState()

    buildSVGAttrs(
        state,
        visualState,
        isSVGTag(Component),
        props.transformTemplate,
        parseStyleProp(props.style)
    )

    const visualProps: Record<string, any> = {
        ...state.attrs,
        style: { ...state.style },
    }

    if (props.style) {
        const rawStyles: ResolvedValues = {}
        copyRawValuesOnly(rawStyles, parseStyleProp(props.style), props)
        visualProps.style = { ...rawStyles, ...visualProps.style }
    }

    return visualProps
}
