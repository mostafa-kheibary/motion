import { useAnimationFrame } from "../utils/use-animation-frame.svelte"
import { useMotionValue } from "./use-motion-value.svelte"

export function useTime() {
    const time = useMotionValue(0)
    useAnimationFrame((t) => time.set(t))
    return time
}
