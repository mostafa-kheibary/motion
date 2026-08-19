import { warnOnce } from "motion-utils"
import {
    createMotionComponent,
    type MotionComponentOptions,
} from "../../motion/create-motion-component"
import type { DOMMotionComponents } from "../dom/types"

type MotionProxy = typeof createMotionComponent &
    DOMMotionComponents & { create: typeof createMotionComponent }

export function createMotionProxy(): MotionProxy {
    if (typeof Proxy === "undefined") {
        return createMotionComponent as MotionProxy
    }

    const componentCache = new Map<string, any>()

    const factory = (
        Component: string | any,
        options?: MotionComponentOptions
    ) => createMotionComponent(Component, options)

    const deprecatedFactoryFunction = (
        Component: string | any,
        options?: MotionComponentOptions
    ) => {
        if (process.env.NODE_ENV !== "production") {
            warnOnce(
                false,
                "motion() is deprecated. Use motion.create() instead."
            )
        }
        return factory(Component, options)
    }

    return new Proxy(deprecatedFactoryFunction, {
        get: (_target, key) => {
            if (key === "create") return factory
            if (typeof key !== "string") return undefined

            if (!componentCache.has(key)) {
                componentCache.set(key, createMotionComponent(key))
            }

            return componentCache.get(key)!
        },
    }) as MotionProxy
}
