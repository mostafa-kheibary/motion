import type { Component } from "svelte"

const exampleModules = import.meta.glob("../examples/*.svelte", {
    eager: true,
    import: "default",
}) as Record<string, Component>

const testModules = import.meta.glob("../tests/*.svelte", {
    eager: true,
    import: "default",
}) as Record<string, Component>

function byName(modules: Record<string, Component>) {
    const map: Record<string, Component> = {}
    for (const path in modules) {
        const name = path.split("/").pop()!.replace(/\.svelte$/, "")
        map[name] = modules[path]
    }
    return map
}

const examples = byName(exampleModules)
const tests = byName(testModules)

export const exampleNames = Object.keys(examples).sort()
export const testNames = Object.keys(tests).sort()

export function getExample(name: string) {
    return examples[name]
}

export function getTest(name: string) {
    return tests[name]
}
