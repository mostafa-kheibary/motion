<script lang="ts">
    import { animate } from "motion-s"

    $effect(() => {
        let count = 0;
        for (let i = 0; i < 2000; i++) {
            count++;
            animate("rgba(0,0,0,0)", "rgba(255,255,255,1)", { duration: 20 });
        }
        console.log("started ", count, "animations");
    })
</script>


