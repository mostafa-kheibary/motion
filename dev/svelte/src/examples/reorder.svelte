<script>
    import { Reorder } from "motion-s"

    let items = $state(["Tomato", "Cucumber", "Mustard", "Chicken"])
</script>

<div class="wrap">
    <p>Drag items to reorder</p>
    <Reorder.Group
        axis="y"
        values={items}
        onReorder={(next) => (items = next)}
        style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            width: 280,
        }}
    >
        {#each items as item (item)}
            <Reorder.Item
                value={item}
                style={{
                    listStyle: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: 16,
                    marginBottom: 10,
                    backgroundColor: "#fff",
                    borderRadius: 12,
                    color: "#111",
                    fontWeight: 600,
                    cursor: "grab",
                }}
            >
                {item}
            </Reorder.Item>
        {/each}
    </Reorder.Group>
</div>

<style>
    .wrap {
        padding: 40px;
    }
    p {
        margin: 0 0 16px;
        color: rgba(255, 255, 255, 0.7);
    }
</style>
