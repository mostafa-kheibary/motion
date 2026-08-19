<script lang="ts">
    import { useAnimate } from "motion-s"

    import { css, asRef } from "$lib/react-port"

    const [scope, animate] = useAnimate();
</script>

<div {@attach asRef(scope)} class="App">
    <div class="four" style={css({
    width: 50,
    height: 50,
    opacity: 0.5,
    backgroundColor: "hotpink",
    transform: "scale(0.1)",
})}></div>
    <p>Take in original transform</p>
    <button onclick={() => {
    animate([
        [
            ".four",
            { x: 90, scale: 2, opacity: 1 },
            { duration: 2 },
        ],
    ]);
}}>play</button>
</div>
