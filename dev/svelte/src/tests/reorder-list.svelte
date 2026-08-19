<script>
    import { Reorder } from "motion-s"

    let items = $state(["a", "b", "c"])
</script>

<Reorder.Group
    axis="y"
    values={items}
    onReorder={(next) => (items = next)}
    style={{ listStyle: "none", padding: 0, margin: 0, width: 200 }}
>
    {#each items as item (item)}
        <Reorder.Item
            value={item}
            id={"item-" + item}
            style={{
                height: 50,
                marginBottom: 10,
                background: "#fff",
                color: "#111",
            }}
        >
            {item}
        </Reorder.Item>
    {/each}
</Reorder.Group>
