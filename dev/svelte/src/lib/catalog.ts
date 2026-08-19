import type { Component } from "svelte"

const exampleModules = import.meta.glob("../examples/*.svelte")
const testModules = import.meta.glob("../tests/*.svelte")

function namesFrom(modules: Record<string, unknown>) {
    return Object.keys(modules)
        .map((path) => path.split("/").pop()!.replace(/\.svelte$/, ""))
        .sort()
}

export const exampleNames = namesFrom(exampleModules)
export const testNames = namesFrom(testModules)

export function getExampleLoader(name: string) {
    return exampleModules[`../examples/${name}.svelte`]
}

export function getTestLoader(name: string) {
    return testModules[`../tests/${name}.svelte`]
}
