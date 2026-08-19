<script lang="ts">
    import { motion } from "motion-s"

    import { css } from "$lib/react-port"

    const styleA = {
        width: 200,
        height: 200,
        background: "white",
        borderRadius: 20,
    };
</script>

<div style={css({ height: "500vh", paddingTop: 100 })}><motion.div dragDirectionLock drag="x" style={styleA} /></div>
