<script lang="ts">
    import { motion } from "motion-s"

    import { css } from "$lib/react-port"

    /**
     * An example of whileFocus dom event
     */
    const list = [
        { name: "Apple", color: "#66CC33" },
        { name: "Banana", color: "#ffe135" },
        { name: "Strawberry", color: "#fc5a8d" },
        { name: "Blueberry", color: "#4f86f7" },
    ];
    const buttonStyle = {
        border: "none",
        outline: "none",
        width: 200,
        height: 50,
        margin: 5,
        fontSize: 15,
        borderRadius: 10,
        color: "#000000",
    };
</script>

<ul style={css({ listStyle: "none", margin: "none", padding: "none" })}>
    {#each list as { name, color }, _i (name)}
        <li>
            <motion.button initial={{ backgroundColor: "#FFFFFF" }} whileHover={{
    backgroundColor: color,
    scale: 1.1,
}} whileFocus={{
    backgroundColor: color,
    scale: 1,
}} style={buttonStyle}>{name}</motion.button>
        </li>
    {/each}
</ul>
