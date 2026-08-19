<script lang="ts">
    import { motion } from "motion-s"

    const styleA = {
        width: 100,
        height: 100,
        background: "white",
        borderRadius: "10px",
    };
    const variants = {
        default: { scaleX: 1, scaleY: 1 },
        squishX: { scaleX: 0.5, scaleY: 1.3 },
        squishY: { scaleX: 1.3, scaleY: 0.5 },
    };
    let squish = $state("default")
    function setSquish(v) {
        squish = typeof v === "function" ? v(squish) : v
    }
    const onLock = (axis) => {
        if (axis === "x") {
            setSquish("squishY");
        }
        else {
            setSquish("squishX");
        }
    };
</script>

<motion.div drag dragDirectionLock={true} onDirectionLock={onLock} onDragEnd={() => setSquish("default")} initial={{ scale: 1 }} {variants} animate={squish} style={styleA} />
