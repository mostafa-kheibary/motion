export function usePageInView() {
    let isInView = $state(true)

    $effect(() => {
        const handleVisibilityChange = () => {
            isInView = !document.hidden
        }
        if (document.hidden) handleVisibilityChange()
        document.addEventListener("visibilitychange", handleVisibilityChange)
        return () => {
            document.removeEventListener(
                "visibilitychange",
                handleVisibilityChange
            )
        }
    })

    return isInView
}
