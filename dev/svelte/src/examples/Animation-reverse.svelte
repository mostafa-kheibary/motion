<script lang="ts">
    import { useAnimate } from "motion-s"

    import { css, asRef } from "$lib/react-port"

    const [scope, animate] = useAnimate();
</script>

<div {@attach asRef(scope)} class="App">
    <div class="four" style={css({ width: 50, height: 50, backgroundColor: "blue" })}></div>
    <p>reverse</p>
    <button onclick={() => {
    const animation = animate([
        "my label",
        [".four", { x: 90 }, { duration: 2 }],
    ]);
    animation.time = animation.duration;
    animation.speed = -1;
}}>play</button>
</div>
