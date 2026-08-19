<script>
    import { motion } from "motion-s"

    let open = $state(true)
    const items = [0, 1, 2]

    const container = {
        open: {
            transition: { staggerChildren: 0.08, delayChildren: 0.04 },
        },
        closed: {
            transition: {
                staggerChildren: 0.05,
                staggerDirection: -1,
            },
        },
    }

    const item = {
        open: {
            opacity: 1,
            y: 0,
            scale: 1,
            backgroundColor: "#fff",
        },
        closed: {
            opacity: 0.35,
            y: 28,
            scale: 0.8,
            backgroundColor: "#88f",
        },
    }
</script>

<div class="wrap">
    <p>Tap — parent variant orchestrates children</p>
    <motion.div
        initial={false}
        animate={open ? "open" : "closed"}
        variants={container}
        onTap={() => (open = !open)}
        style={{
            display: "flex",
            gap: 12,
            cursor: "pointer",
        }}
    >
        {#each items as i (i)}
            <motion.div
                variants={item}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                style={{
                    width: 80,
                    height: 80,
                    background: "#fff",
                    borderRadius: 16,
                }}
            />
        {/each}
    </motion.div>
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
