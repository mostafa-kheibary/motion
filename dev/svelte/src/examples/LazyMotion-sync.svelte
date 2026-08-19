<script lang="ts">
    import { m, LazyMotion, domAnimation } from "motion-s"

    import Component from "./_port/LazyMotion-sync/Component.svelte"
</script>

<LazyMotion features={domAnimation}><Component /></LazyMotion>
