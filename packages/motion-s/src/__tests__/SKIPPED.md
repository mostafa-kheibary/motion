# Skipped tests (React-runtime-specific)

These `framer-motion` tests are not ported because they assert React internals, not Motion behavior:

- React StrictMode double-invoke (`strict-mode-*`)
- RSC `"use client"` / `framer-motion/client`
- `React.lazy` / `Suspense` (`suspense-animation-resume`, `variant-propagation-suspense`)
- `forwardRef` displayName (`motion-ref-forwarding`)
- `framer-motion/m` CJS chunk identity (`lazy-motion-react-m-subpath`)
- Radix dialog presence (`animate-presence-radix-dialog`) until a matching Svelte page exists

Do not skip layout, drag, or presence because they are hard.
