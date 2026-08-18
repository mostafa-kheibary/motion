<script>
    import { motion } from "motion-s"

    let on = $state(false)

    const style = {
        width: 100,
        height: 100,
        backgroundColor: "#fff",
        borderRadius: 20,
        cursor: "pointer",
    }
</script>

<div class="wrap">
    <p>Tap to animate styles</p>
    <motion.div
        animate={on
            ? {
                  backgroundColor: "#ff4d6d",
                  borderRadius: 50,
                  rotate: 90,
                  scale: 1.2,
              }
            : {
                  backgroundColor: "#fff",
                  borderRadius: 20,
                  rotate: 0,
                  scale: 1,
              }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        onTap={() => (on = !on)}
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
