import { camelToDash } from "motion-dom"

const unitless = new Set([
    "opacity",
    "zIndex",
    "fontWeight",
    "lineHeight",
    "flex",
    "flexGrow",
    "flexShrink",
    "order",
    "tabSize",
    "widows",
    "orphans",
    "zoom",
    "fillOpacity",
    "strokeOpacity",
    "strokeDashoffset",
    "strokeWidth",
])

function stringifyStyle(style: Record<string, any>) {
    let css = ""
    for (const key in style) {
        const value = style[key]
        if (value == null || value === "") continue
        const cssKey = camelToDash(key)
        const cssValue =
            typeof value === "number" && value !== 0 && !unitless.has(key)
                ? value + "px"
                : value
        css += (css ? "; " : "") + cssKey + ": " + cssValue
    }
    return css
}

export function toSvelteAttrs(props: Record<string, any>) {
    const out: Record<string, any> = {}
    for (const key in props) {
        if (
            key.startsWith("on") &&
            key.length > 2 &&
            key[2] === key[2].toUpperCase()
        ) {
            out["on" + key.slice(2).toLowerCase()] = props[key]
        } else if (key === "style" && props.style && typeof props.style === "object") {
            out.style = stringifyStyle(props.style)
        } else if (key === "className") {
            out.class = props.className
        } else {
            out[key] = props[key]
        }
    }
    return out
}
