<script>
    import { motion } from "../../render/components/motion/proxy"

    let on = $state(false)
</script>

<motion.div
    id="box"
    animate={on
        ? {
              backgroundColor: "#ff0099",
              borderRadius: 50,
              rotate: 90,
              scale: 1.2,
          }
        : {
              backgroundColor: "#ffffff",
              borderRadius: 20,
              rotate: 0,
              scale: 1,
          }}
    transition={{ type: false }}
    onTap={() => (on = !on)}
    style={{
        width: 100,
        height: 100,
        background: "#ffffff",
        borderRadius: 20,
        cursor: "pointer",
    }}
/>
