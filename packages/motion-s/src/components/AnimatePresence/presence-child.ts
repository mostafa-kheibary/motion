import { getContext, setContext } from "svelte"
import type { PresenceContextProps } from "motion-dom"

/**
 * State shared by every motion component within a single `AnimatePresence`.
 */
export interface AnimatePresenceState {
    readonly custom: any
    readonly mode: "sync" | "popLayout" | "wait"
    readonly anchorX: "left" | "right"
    readonly anchorY: "top" | "bottom"
    readonly root?: HTMLElement | ShadowRoot
    readonly presenceAffectsLayout: boolean
    readonly blockInitialAnimation: boolean
    readonly isWaiting: boolean
    startExit(child: PresenceChildState): void
    endExit(child: PresenceChildState): void
    waitForExits(callback: () => void): () => void
}

const key = Symbol("animate-presence")

export function getAnimatePresenceState(): AnimatePresenceState | null {
    return (getContext(key) as AnimatePresenceState | undefined) ?? null
}

export function setAnimatePresenceState(state: AnimatePresenceState) {
    setContext(key, state)
}

let idCount = 0

/**
 * The Svelte equivalent of React's `PresenceChild`. React can wrap each child of
 * `AnimatePresence` in a component that owns its presence state — Svelte has no
 * such boundary, so instead every motion component owns one of these and links it
 * to the nearest ancestor, forming the same tree.
 */
export class PresenceChildState implements PresenceContextProps {
    id = "presence-" + idCount++
    isPresent = true

    private members = new Map<string | number, boolean>()
    private nested = new Set<PresenceChildState>()
    private resolveExit: (() => void) | null = null

    constructor(
        private root: AnimatePresenceState,
        private parent: PresenceChildState | null,
        private hooks: { onExit: () => void; onEnter: () => void }
    ) {
        parent?.nested.add(this)
    }

    get initial() {
        return this.root.blockInitialAnimation ? (false as const) : undefined
    }

    get custom() {
        return this.root.custom
    }

    get presenceAffectsLayout() {
        return this.root.presenceAffectsLayout
    }

    destroy() {
        this.parent?.nested.delete(this)
    }

    register = (id: string | number) => {
        this.members.set(id, false)

        return () => {
            this.members.delete(id)
            this.check()
        }
    }

    onExitComplete = (id: string | number) => {
        if (this.members.get(id) !== false) return

        this.members.set(id, true)
        this.check()
    }

    /**
     * Flip to exiting and resolve once this subtree has finished animating out.
     */
    exit(): Promise<void> {
        if (this.isPresent) {
            this.isPresent = false
            this.members.forEach((_, id) => this.members.set(id, false))
            this.hooks.onExit()
            this.nested.forEach((child) => child.exit())
        }

        return new Promise<void>((resolve) => {
            this.resolveExit = resolve
            this.check()
        })
    }

    /**
     * Reverse an in-progress exit, e.g. when a removed element is re-added
     * before its exit animation has finished.
     */
    enter() {
        if (this.isPresent) return

        this.isPresent = true
        this.resolveExit = null
        this.hooks.onEnter()
        this.nested.forEach((child) => child.enter())
    }

    isComplete(): boolean {
        if (this.isPresent) return true

        for (const isMemberComplete of this.members.values()) {
            if (!isMemberComplete) return false
        }

        for (const child of this.nested) {
            if (!child.isComplete()) return false
        }

        return true
    }

    private check() {
        if (this.resolveExit && this.isComplete()) {
            const resolve = this.resolveExit
            this.resolveExit = null
            resolve()
        }

        if (this.parent && !this.parent.isPresent) this.parent.check()
    }
}
