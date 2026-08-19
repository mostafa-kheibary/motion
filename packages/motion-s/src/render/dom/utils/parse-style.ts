export function parseStyleProp(style: unknown): Record<string, any> {
    if (style && typeof style === "object") return style as Record<string, any>
    if (typeof style !== "string" || !style) return {}

    const out: Record<string, any> = {}
    const decls = style.split(";")
    for (let i = 0; i < decls.length; i++) {
        const decl = decls[i]
        const colon = decl.indexOf(":")
        if (colon === -1) continue
        const rawKey = decl.slice(0, colon).trim()
        const value = decl.slice(colon + 1).trim()
        if (!rawKey) continue
        out[dashToCamel(rawKey)] = value
    }
    return out
}

function dashToCamel(key: string) {
    let out = ""
    for (let i = 0; i < key.length; i++) {
        if (key[i] === "-" && key[i + 1]) {
            out += key[++i].toUpperCase()
        } else {
            out += key[i]
        }
    }
    return out
}
