<script lang="ts">
    import { animate } from "motion-s"

    $effect(() => {
        let count = 0;
        for (let i = 0; i < 2000; i++) {
            count++;
            animate(0, 100, { duration: 20, ease: "linear" });
        }
        console.log("started ", count, "animations");
    })
</script>


