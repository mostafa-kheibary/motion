export type MutableRefObject<T> = {
    current: T
}

export type RefObject<T> = {
    current: T | null
}
