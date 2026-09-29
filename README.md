# Motion

A physics-based UI component library — every component moves with spring physics and inertia instead of fixed CSS durations.

**Live demo:** https://motion-ui-that-moves.vercel.app · **Portfolio:** https://portfolio-sandrasaeboe.vercel.app

## Components

| Component | Behaviour |
|---|---|
| `SpringButton` | Magnetic pull toward the cursor, physically presses on click. Four variants. |
| `SpringCard` | 3D tilt that follows the cursor, with a tracking glow and overshoot on release. |
| `SpringSlider` | Thumb squishes when grabbed, stretches while dragging, snaps back with momentum. |
| `SpringToggle` | Thumb compresses on press and springs across. |
| `SpringModal` | Enters with spring scale, backdrop fades independently. |
| `SpringInput` | Floating label and a focus ring driven by spring velocity. |

Each component is shown with a live demo and a props reference on the demo site. A config panel lets you tune stiffness, damping and mass in real time.

## How it works

All motion comes from one small hook in [`src/hooks/useSpring.js`](src/hooks/useSpring.js) (`createSpring`, `useSpringValue`, `useSpring2D`) that integrates a damped spring every animation frame. Components never use CSS transitions for their core motion, so interrupted animations keep their velocity instead of restarting.

## Tech

React · JavaScript · `requestAnimationFrame` · no animation libraries

## Run locally

```bash
npm install
npm start
```

---

Designed and built by Sandra Sæbø.
