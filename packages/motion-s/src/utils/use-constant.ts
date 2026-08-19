type Init<T> = () => T

export function useConstant<T>(init: Init<T>): T {
    return init()
}
