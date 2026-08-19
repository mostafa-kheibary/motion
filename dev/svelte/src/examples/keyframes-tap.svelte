<script>
    import { motion } from "motion-s"

    let pulse = $state("a")

    const bounce = {
        a: { x: [0, 180, 0], rotate: [0, 90, 0] },
        b: { x: [0, 180, 0], rotate: [0, 90, 0] },
    }

    const style = {
        width: 100,
        height: 100,
        backgroundColor: "#fff",
        borderRadius: 20,
        cursor: "pointer",
    }
</script>

<div class="wrap">
    <p>Tap to replay the keyframe sequence</p>
    <motion.div
        initial={false}
        animate={pulse}
        variants={bounce}
        transition={{
            duration: 0.8,
            ease: ["easeOut", "easeIn"],
            times: [0, 0.4, 1],
        }}
        onTap={() => (pulse = pulse === "a" ? "b" : "a")}
        {style}
    />
</div>

<style>
    .wrap {
        padding: 40px;
    }
    p {
        margin: 0 0 16px;
        color: rgba(255, 255, 255, 0.7);
    }
</style>
