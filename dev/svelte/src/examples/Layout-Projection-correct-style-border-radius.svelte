<script lang="ts">
    import { motion } from "motion-s"

    /**
     * This demonstrates automatic border radius animations
     * on individual corners, including scale and child scale correction
     */
    const borderTransition = {
        duration: 1,
        repeat: Infinity,
        repeatType: "reverse",
    };
    const transition = {
        default: { duration: 6 },
        borderTopRightRadius: borderTransition,
        borderBottomRightRadius: borderTransition,
        borderRadius: borderTransition,
    };
    const parent = {
        backgroundColor: "white",
    };
    const bigParent = {
        ...parent,
        width: 100,
        height: 100,
        borderRadius: 50,
        borderBottomRightRadius: "10px",
    };
    const smallParent = {
        ...parent,
        width: 500,
        height: 100,
        borderRadius: 50,
        borderBottomRightRadius: "10px",
    };
    let isOn = $state(false)
    function setIsOn(v) {
        isOn = typeof v === "function" ? v(isOn) : v
    }
</script>

<motion.div layout style={isOn ? bigParent : smallParent} onclick={() => setIsOn(!isOn)} {transition} />
