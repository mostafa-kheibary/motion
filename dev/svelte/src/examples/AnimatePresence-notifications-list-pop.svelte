<script lang="ts">
    import { motion, AnimatePresence } from "motion-s"

    import { add, styles } from "./_port/AnimatePresence-notifications-list-pop/shared"

    import Notification from "./_port/AnimatePresence-notifications-list-pop/Notification.svelte"

    let notifications = $state([0])
    function setNotifications(v) {
        notifications = typeof v === "function" ? v(notifications) : v
    }
</script>

<svelte:head>
        {@html "<style>" + (styles) + "</style>"}
    </svelte:head>
<div class="container">
    <ul>
        <AnimatePresence mode="popLayout" initial={false}>
            {#each notifications as id, _i (id)}
                <Notification {id} {notifications} {setNotifications} />
            {/each}
        </AnimatePresence>
    </ul>
    <button onclick={() => setNotifications(add(notifications))}>+</button>
    </div>
