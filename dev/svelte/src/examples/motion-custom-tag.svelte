<script lang="ts">
    import { motion } from "motion-s"

    const CustomComponent = motion.create("global");
</script>

<CustomComponent data-testid="custom-element" style={{ width: 100, height: 100, background: "white" }} />
