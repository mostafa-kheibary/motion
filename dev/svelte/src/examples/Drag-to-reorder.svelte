<script lang="ts">
    import { Reorder, useMotionValue, animate } from "motion-s"

    import { initialItems, verticalList, horizontalList, styles } from "./_port/Drag-to-reorder/shared"

    import Item from "./_port/Drag-to-reorder/Item.svelte"

    let items = $state(initialItems)
    function setItems(v) {
        items = typeof v === "function" ? v(items) : v
    }
    const axis = "y";
</script>

<svelte:head>
        {@html "<style>" + (styles) + "</style>"}
    </svelte:head>
<Reorder.Group axis="y" onReorder={setItems} style={axis === "y" ? verticalList : horizontalList} values={items}>
    {#each items as item, _i (item)}
        <Item {axis} {item} />
    {/each}
    </Reorder.Group>
