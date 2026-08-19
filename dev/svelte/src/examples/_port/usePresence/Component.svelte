<script lang="ts">
    import { usePresence, AnimatePresence } from "motion-s"

    import { css } from "$lib/react-port"

    import { style } from "./shared"

    const [isPresent, safeToRemove] = usePresence();
    $effect(() => {
        !isPresent && setTimeout(safeToRemove, 1000);
    })
</script>

<div style={css({ ...style, background: isPresent ? "green" : "red" })} />
