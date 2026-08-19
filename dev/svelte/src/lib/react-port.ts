const UNITLESS = new Set([
    "opacity",
    "zIndex",
    "fontWeight",
    "lineHeight",
    "flex",
    "flexGrow",
    "flexShrink",
    "order",
    "zoom",
    "scale",
    "scaleX",
    "scaleY",
    "scaleZ",
    "fillOpacity",
    "strokeOpacity",
    "strokeWidth",
    "stopOpacity",
    "tabSize",
    "columnCount",
    "animationIterationCount",
    "borderImageOutset",
    "borderImageSlice",
    "borderImageWidth",
    "boxFlex",
    "boxFlexGroup",
    "boxOrdinalGroup",
    "gridArea",
    "gridRow",
    "gridRowEnd",
    "gridRowStart",
    "gridColumn",
    "gridColumnEnd",
    "gridColumnStart",
    "fontSizeAdjust",
    "lineClamp",
    "orphans",
    "widows",
    "WebkitLineClamp",
])

function toCssKey(key: string) {
    return key.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`)
}

export function css(
    style: Record<string, any> | string | undefined | null
): string | undefined {
    if (!style) return undefined
    if (typeof style === "string") return style
    let out = ""
    for (const key in style) {
        const value = style[key]
        if (value == null || value === false) continue
        const cssKey = toCssKey(key)
        const needsPx =
            typeof value === "number" &&
            value !== 0 &&
            !UNITLESS.has(key) &&
            !cssKey.startsWith("--")
        out += `${cssKey}:${needsPx ? `${value}px` : value};`
    }
    return out
}

export function asRef<T>(ref: { current: T | null }) {
    return (node: T) => {
        ref.current = node
        return () => {
            ref.current = null
        }
    }
}

export function distance2D(
    a: { x: number; y: number },
    b: { x: number; y: number }
) {
    const xDelta = a.x - b.x
    const yDelta = a.y - b.y
    return Math.sqrt(xDelta * xDelta + yDelta * yDelta)
}

export { wrap } from "motion-utils"
