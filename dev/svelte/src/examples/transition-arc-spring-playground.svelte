<script lang="ts">
    import { arc, motion } from "motion-s"

    import { css } from "$lib/react-port"

    import { DIRECTIONS, containerStyle, stageStyle, panelStyle, toggleBtn, codeStyle } from "./_port/transition-arc-spring-playground/shared"

    import Marker from "./_port/transition-arc-spring-playground/Marker.svelte"

    import Slider from "./_port/transition-arc-spring-playground/Slider.svelte"

    import Radio from "./_port/transition-arc-spring-playground/Radio.svelte"

    let strength = $state(1)
    function setStrength(v) {
        strength = typeof v === "function" ? v(strength) : v
    }
    let peak = $state(0.5)
    function setPeak(v) {
        peak = typeof v === "function" ? v(peak) : v
    }
    let rotateScale = $state(1)
    function setRotateScale(v) {
        rotateScale = typeof v === "function" ? v(rotateScale) : v
    }
    let direction = $state("auto")
    function setDirection(v) {
        direction = typeof v === "function" ? v(direction) : v
    }
    let bounce = $state(0.6)
    function setBounce(v) {
        bounce = typeof v === "function" ? v(bounce) : v
    }
    let visualDuration = $state(0.6)
    function setVisualDuration(v) {
        visualDuration = typeof v === "function" ? v(visualDuration) : v
    }
    let target = $state("a")
    function setTarget(v) {
        target = typeof v === "function" ? v(target) : v
    }
    const path = $derived.by(() => arc({
        strength,
        peak,
        direction: direction === "auto" ? undefined : direction,
        rotate: rotateScale,
    }))
    const A = { x: 0, y: 0 };
    const B = { x: 400, y: 0 };
    const pos = $derived(target === "a" ? A : B)
    const code = $derived(`arc({
      strength: ${strength.toFixed(2)},
      peak: ${peak.toFixed(2)},
      direction: ${direction === "auto" ? "undefined" : `"${direction}"`},
      rotate: ${rotateScale === 0 ? "false" : rotateScale.toFixed(2)},
    })

    // transition
    {
      type: "spring",
      bounce: ${bounce.toFixed(2)},
      visualDuration: ${visualDuration.toFixed(2)},
      path,
    }`)
</script>

<div style={css(containerStyle)}>
    <div style={css(stageStyle)}>
        <Marker label="A" x={100} y={300} />
        <Marker label="B" x={500} y={300} />
        <motion.div animate={pos} transition={{
    type: "spring",
    bounce,
    visualDuration,
    path,
}} style={{
    position: "absolute",
    top: 280,
    left: 80,
    width: 40,
    height: 40,
    borderRadius: 8,
    background: "tomato",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
}} />
        <button onclick={() => setTarget((t) => (t === "a" ? "b" : "a"))} style={css(toggleBtn)}>
            Toggle →
            {target === "a" ? "B" : "A"}
        </button>
    </div>
    <div style={css(panelStyle)}>
        <h3 style={css({ margin: 0, font: "600 14px ui-sans-serif" })}>arc() + spring</h3>
        <Slider label="bounce" value={bounce} min={0} max={1} step={0.05} onchange={setBounce} help="0 = no bounce, 1 = extremely bouncy" />
        <Slider label="visualDuration (s)" value={visualDuration} min={0.1} max={3} step={0.05} onchange={setVisualDuration} help="visual time to reach target; bounce settles after" />
        <hr style={css({ border: 0, borderTop: "1px solid #eee", margin: "16px 0" })} />
        <Slider label="strength" value={strength} min={0} max={1.5} step={0.05} onchange={setStrength} help="bulge perpendicular to chord, as fraction of distance" />
        <Slider label="peak" value={peak} min={0} max={1} step={0.05} onchange={setPeak} help="where along the chord (0–1) the arc reaches max height" />
        <Radio label="direction" value={direction} options={DIRECTIONS} onchange={setDirection} />
        <Slider label="rotate" value={rotateScale} min={0} max={2} step={0.05} onchange={setRotateScale} help="0 = off; otherwise multiplier on tangent-vs-baseline" />
        <pre style={css(codeStyle)}>{code}</pre>
    </div>
</div>
