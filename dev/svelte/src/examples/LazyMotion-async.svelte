<script lang="ts">
    import { m, LazyMotion } from "motion-s"

    import Component from "./_port/LazyMotion-async/Component.svelte"
</script>

<LazyMotion features={() => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            import("./_port/LazyMotion-async/dynamic-features").then((res) => {
                reject();
                resolve(res.default);
            });
        }, 5000);
    });
}}><Component /></LazyMotion>
