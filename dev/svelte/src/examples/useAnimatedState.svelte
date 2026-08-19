<script lang="ts">
    import { useDeprecatedAnimatedState } from "motion-s"

    import { css } from "$lib/react-port"

    const [state, animate] = useDeprecatedAnimatedState({
        foo: 0,
    });
    console.log(state.foo);
    let _once0 = false
    $effect(() => {
        if (_once0) return
        _once0 = true
        (() => {
        animate({ foo: 100 }, { duration: 3 });
    })()
    })
</script>

<div style={css({ color: "white" })}>{state.foo}</div>
