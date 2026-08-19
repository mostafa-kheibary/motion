<script lang="ts">
    import { resolveTransition } from "motion-dom"
    import { getMotionConfig, setMotionConfig } from "../../context/MotionConfigContext"
    import { loadExternalIsValidProp } from "../../render/dom/utils/filter-props"
    import { useConstant } from "../../utils/use-constant"
    import type { MotionConfigProps } from "./types"

    let { children, isValidProp, ...config }: MotionConfigProps = $props()

    isValidProp && loadExternalIsValidProp(isValidProp)

    const parentConfig = getMotionConfig()
    const isStatic = useConstant(() => config.isStatic ?? parentConfig.isStatic)

    const context = $derived.by(() => {
        const merged = { ...parentConfig, ...config, isStatic }
        merged.transition = resolveTransition(
            merged.transition,
            parentConfig.transition
        )
        return merged
    })

    setMotionConfig(context)
</script>

{@render children?.()}
