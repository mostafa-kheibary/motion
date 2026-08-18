<script>
    import { resolveTransition } from "motion-dom"
    import { getMotionConfig, setMotionConfig } from "../../context/MotionConfigContext"
    import { loadExternalIsValidProp } from "../../render/dom/utils/filter-props"
    import { useConstant } from "../../utils/use-constant"

    let { children, isValidProp, ...config } = $props()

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
