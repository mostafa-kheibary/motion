import {
    AnyResolvedKeyframe,
    attachFollow,
    FollowValueOptions,
    isMotionValue,
    MotionValue,
} from "motion-dom"
import { getMotionConfig } from "../context/MotionConfigContext"
import { useMotionValue } from "./use-motion-value.svelte"
import { useTransform } from "./use-transform.svelte"

export function useFollowValue(
    source: MotionValue<string> | MotionValue<number> | AnyResolvedKeyframe,
    options: FollowValueOptions = {}
) {
    const { isStatic } = getMotionConfig()
    const getFromSource = () => (isMotionValue(source) ? source.get() : source)

    if (isStatic) {
        return useTransform(getFromSource)
    }

    const value = useMotionValue(getFromSource())

    $effect.pre(() => {
        return attachFollow(value, source, options)
    })

    return value
}
