<script lang="ts">
    import { setLazyContext } from "../../context/LazyContext"
    import { loadFeatures } from "../../motion/features/load-features"
    import type { LazyFeatureBundle, LazyProps } from "./types"
    import type { CreateVisualElement } from "../../render/types"

    let { children, features, strict = false }: LazyProps = $props()

    let renderer = $state<CreateVisualElement | undefined>(undefined)

    function isLazyBundle(value: LazyProps["features"]): value is LazyFeatureBundle {
        return typeof value === "function"
    }

    if (!isLazyBundle(features)) {
        const { renderer: r, ...loadedFeatures } = features
        renderer = r
        loadFeatures(loadedFeatures)
    }

    $effect(() => {
        if (isLazyBundle(features)) {
            features().then(({ renderer: r, ...loadedFeatures }) => {
                loadFeatures(loadedFeatures)
                renderer = r
            })
        }
    })

    setLazyContext({ renderer, strict })
</script>

{@render children?.()}
