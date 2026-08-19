<script lang="ts">
    import { motion, AnimatePresence, LayoutGroup } from "motion-s"

    import { css } from "$lib/react-port"

    import { styles, moveItem } from "./_port/Shared-layout-lists/shared"

    import List from "./_port/Shared-layout-lists/List.svelte"

    let lists = $state([
        [3, 1, 2],
        [7, 8, 9],
    ])
    function setLists(v) {
        lists = typeof v === "function" ? v(lists) : v
    }
</script>

<LayoutGroup>
    <div style={css({
    position: "fixed",
    inset: 0,
    backgroundColor: "#222222",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
})}>
        <div style={css(styles.container)}>
            <List list={lists[0]} onItemClick={(id) => moveItem(id, 1, lists, setLists)} backgroundColor="#ff3366" />
            <List list={lists[1]} onItemClick={(id) => moveItem(id, 0, lists, setLists)} backgroundColor="#0099ff" />
        </div>
    </div>
</LayoutGroup>
