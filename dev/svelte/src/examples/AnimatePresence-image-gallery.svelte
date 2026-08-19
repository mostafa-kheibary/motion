<script lang="ts">
    import { motion, AnimatePresence } from "motion-s"

    import { wrap } from "$lib/react-port"

    import { images } from "./_port/AnimatePresence-image-gallery/shared"

    import Image from "./_port/AnimatePresence-image-gallery/Image.svelte"

    let [page, delta] = $state([0, 0])
    function setPage(v) {
        [page, delta] = typeof v === "function" ? v([page, delta]) : v
    }
    const imageIndex = wrap(0, images.length, page);
    const paginate = (newDelta: number) => {
        setPage([page + newDelta, newDelta]);
    };
</script>

<svelte:head>
        {@html "<style>" + (`
.example-container {
  width: 100vw;
  height: 100vh;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
}

.next,
.prev {
  top: 50%;
  position: absolute;
  background: white;
  border-radius: 30px;
  width: 40px;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  user-select: none;
  cursor: pointer;
  font-weight: bold;
  font-size: 18px;
  z-index: 2;
}

.next {
  right: 10px;
}

.prev {
  left: 10px;
}

img {
  position: absolute;
  max-width: 100vw;
}

.refresh {
  padding: 10px;
  position: absolute;
  background: rgba(0, 0, 0, 0.4);
  border-radius: 10px;
  width: 20px;
  height: 20px;
  top: 10px;
  right: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
}
`) + "</style>"}
    </svelte:head>
<div class="example-container">
    <AnimatePresence initial={false} custom={delta}>
        {#key page}
        <Image {delta} {paginate} src={images[imageIndex]} />
        {/key}
    </AnimatePresence>
    <div class="next" onclick={() => paginate(1)}>{">"}</div>
    <div class="prev" onclick={() => paginate(-1)}>{"<"}</div>
    </div>
