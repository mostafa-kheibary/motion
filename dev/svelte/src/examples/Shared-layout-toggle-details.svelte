<script lang="ts">
    import { AnimatePresence, LayoutGroup, motion } from "motion-s"

    import { items } from "./_port/Shared-layout-toggle-details/shared"

    import Item from "./_port/Shared-layout-toggle-details/Item.svelte"
</script>

<LayoutGroup>
    <motion.div initial={{ borderRadius: 25 }} layout style={{
    width: "240px",
    display: "flex",
    flexDirection: "column",
    background: "white",
    padding: "20px",
    borderRadius: 25,
}} id="container">
        {#each items as id, _i (id)}
            <Item i={id} />
        {/each}
    </motion.div>
</LayoutGroup>
