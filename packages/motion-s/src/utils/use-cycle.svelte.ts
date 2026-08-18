import { wrap } from "motion-utils"

export type Cycle = (i?: number) => void
export type CycleState<T> = [T, Cycle]

export function useCycle<T>(...items: T[]): CycleState<T> {
    let index = $state(0)
    const item = $derived(items[index])
    const runCycle: Cycle = (next?: number) => {
        index =
            typeof next !== "number"
                ? wrap(0, items.length, index + 1)
                : next
    }
    return [item, runCycle]
}
