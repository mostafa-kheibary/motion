import type { Reroute } from "@sveltejs/kit"

export const reroute: Reroute = ({ url }) => {
    if (url.pathname !== "/") return

    const test = url.searchParams.get("test")
    if (test) return `/tests/${test}`

    const example = url.searchParams.get("example")
    if (example) return `/examples/${example}`
}
