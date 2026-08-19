import { getContext, setContext } from "svelte"
import type { Axis, Box } from "motion-utils"
import type { RefObject } from "../utils/safe-react-types"

export interface ReorderContextProps<T> {
    axis: "x" | "y"
    registerItem: (item: T, layout: Box) => void
    updateOrder: (item: T, offset: number, velocity: number) => void
    groupRef: RefObject<HTMLElement | SVGElement | null>
}

export interface ItemData<T> {
    value: T
    layout: Axis
}

export type ReorderElementTag = string
export type DefaultGroupElement = "ul"
export type DefaultItemElement = "li"

const key = Symbol("reorder")

export function getReorderContext<T>(): ReorderContextProps<T> | undefined {
    return getContext(key) as ReorderContextProps<T> | undefined
}

export function setReorderContext<T>(value: ReorderContextProps<T>) {
    setContext(key, value)
}

export const ReorderContext = {
    get: getReorderContext,
    set: setReorderContext,
}
