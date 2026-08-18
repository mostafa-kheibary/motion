<script>
    import { setLazyContext } from "../../context/LazyContext"
    import { loadFeatures } from "../../motion/features/load-features"

    let { children, features, strict = false } = $props()

    let renderer = $state(undefined)

    function isLazyBundle(value) {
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
