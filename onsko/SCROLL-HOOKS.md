# Scroll Hooks — Technical Explanation

This document explains the two custom React hooks that power the scroll-based animations on the onsko landing page: **`useParallax`** and **`useGarageDoor`**.

Both hooks share the same core technique — **sticky pinning with scroll progress tracking** — but they serve different visual effects.

---

## Core Concept: Sticky Scroll Pinning

Both hooks rely on a two-element DOM structure:

```
┌─────────────────────────────────┐  ← OUTER wrapper (tall, creates scroll room)
│                                 │
│  ┌───────────────────────────┐  │
│  │   INNER sticky element    │  │  ← Stays pinned at top of viewport
│  │   (position: sticky)      │  │
│  └───────────────────────────┘  │
│                                 │
│        (empty scroll room)      │  ← User scrolls through this space
│                                 │
└─────────────────────────────────┘
```

The outer wrapper is deliberately taller than its visible content (e.g. `min-h-[200vh]`). The inner element uses `position: sticky; top: 0` so it stays pinned to the top of the viewport while the user scrolls through the wrapper's extra height. Once the bottom of the wrapper reaches the viewport bottom, the sticky element detaches and scrolls away normally.

During that pinned time, the hook measures a **progress** value from `0` to `1` that represents how far through the scroll room the user has traveled.

---

## `useParallax`

**File:** `src/hooks/useParallax.js`
**Used by:** `OurStory` section

### Purpose

Pins the "Our Story" section on screen while decorative elements (flower stickers, hand-drawn blobs) drift downward at different speeds. The text and images stay fixed in place. Once the flowers have fully drifted off, the whole section scrolls away.

### How It Works

```js
export function useParallax() {
  const wrapperRef = useRef(null)     // attached to the outer tall div
  const [progress, setProgress] = useState(0)
```

1. **`wrapperRef`** — A React ref attached to the outer `<div className="min-h-[200vh]">`. This div is twice the viewport height, giving one full viewport of scroll room.

2. **Scroll listener** — On every scroll event, the hook requests an animation frame (to avoid layout thrashing) and calculates:

```js
const rect = wrapperRef.current.getBoundingClientRect()
const windowH = window.innerHeight
const scrollable = rect.height - windowH   // total scrollable distance
const scrolled = -rect.top                 // how far we've scrolled into the wrapper
const p = Math.min(1, Math.max(0, scrolled / scrollable))
```

- `rect.top` is the wrapper's top edge relative to the viewport. When the wrapper's top is at the viewport top, `rect.top = 0` so `scrolled = 0`. As the user scrolls down, `rect.top` goes negative, making `scrolled` positive.
- `scrollable` = wrapper height minus one viewport = the extra scroll room (e.g. `200vh - 100vh = 100vh`).
- `p` = `scrolled / scrollable`, clamped to `[0, 1]`.

3. **`progress`** — Updated via `setProgress(p)`, triggering a re-render in the component.

### How the Component Uses It

```jsx
const { wrapperRef, progress } = useParallax()
const drift = progress * window.innerHeight  // 0 → ~viewport height in pixels

<div ref={wrapperRef} className="min-h-[200vh]">
  <section className="sticky top-0 h-screen">
    <FlowerSticker style={{ transform: `translateY(${drift * 0.9}px)` }} />
    <FlowerSticker style={{ transform: `translateY(${drift * 1.1}px)` }} />
    {/* ... text and images (no transform, stay fixed) ... */}
  </section>
</div>
```

- `drift` converts progress (0→1) into a pixel distance (0→viewport height).
- Each flower/blob multiplies `drift` by a different factor (0.7, 0.8, 0.9, 1.0, 1.1, 1.3) so they move at different speeds — this creates the **parallax** illusion.
- The text/images have no transform, so they stay perfectly still while the section is pinned.

### Timeline

| Scroll Position | `progress` | What the User Sees |
|---|---|---|
| Section scrolls into view | `0` | Section pins. Flowers at their starting positions. |
| Midway through scroll room | `0.5` | Section still pinned. Flowers have drifted halfway down. |
| End of scroll room | `1` | Flowers have fully drifted off. Section unpins and scrolls away. |

---

## `useGarageDoor`

**File:** `src/hooks/useGarageDoor.js`
**Used by:** `ProductGrid` section (via the CSS sticky + z-index pattern in `App.jsx`)

### Purpose

Originally built to animate product cards collapsing as the user scrolls. Currently the product grid uses a **pure CSS sticky approach** instead (no JS hook imported), but the hook remains available. The concept is the same: track scroll progress through a pinned section.

### How It Works

```js
export function useGarageDoor(scrollDistance = 600) {
  const wrapperRef = useRef(null)
  const [progress, setProgress] = useState(0)
```

1. **`scrollDistance`** — A configurable parameter (default `600px`) that defines how many pixels of scrolling it takes to go from `progress = 0` to `progress = 1`. Unlike `useParallax` which calculates this from the wrapper's actual height, `useGarageDoor` lets you set a fixed pixel distance.

2. **Scroll calculation:**

```js
const rect = el.getBoundingClientRect()
const scrolled = -rect.top                          // pixels scrolled past wrapper top
const p = Math.min(Math.max(scrolled / scrollDistance, 0), 1)
```

- Same concept: `scrolled = -rect.top` measures how far the wrapper has scrolled above the viewport.
- Divides by the fixed `scrollDistance` instead of deriving it from element height.

3. **Returns** `{ wrapperRef, progress }` — same shape as `useParallax`.

### Key Difference from `useParallax`

| | `useParallax` | `useGarageDoor` |
|---|---|---|
| Scroll distance | Auto-calculated from wrapper height | Fixed pixel value (default 600px) |
| Typical use | Full-screen pinned sections | Partial scroll effects (card collapse, opacity fade) |
| Currently active | Yes (OurStory section) | No (ProductGrid uses pure CSS sticky) |

### The Current ProductGrid Approach (CSS-only)

Instead of using `useGarageDoor` in JS, the product grid achieves its "garage door" effect purely with CSS and layout in `App.jsx`:

```jsx
<ProductGrid />                          {/* min-h-[200vh], inner section is sticky top-0 z-0 */}
<div className="relative z-10 -mt-[100vh]">  {/* scrolls OVER the pinned cards */}
  <MarqueeBanner />
  <ShopByCategory />
  ...
</div>
```

- `ProductGrid` has a tall wrapper (`min-h-[200vh]`) with its content being `sticky top-0`.
- The next `<div>` has `z-10` (renders on top) and `-mt-[100vh]` (negative margin pulls it up into the scroll room).
- As the user scrolls, the z-10 div slides over the pinned product cards — like a garage door closing over them.

---

## Performance Notes

Both hooks use the same performance optimizations:

- **`requestAnimationFrame` gating** — The `ticking` flag ensures the scroll handler only runs once per frame, even if the browser fires multiple scroll events between frames.
- **`{ passive: true }`** — Tells the browser the handler won't call `preventDefault()`, allowing smooth scrolling optimizations.
- **`will-change-transform`** — Applied to animated elements in CSS, promoting them to their own compositor layer for GPU-accelerated transforms.
- **`getBoundingClientRect()`** — Used instead of `scrollY` + offset math because it works correctly regardless of how the element is positioned in the page layout.

---

## Adding More Scroll-Pinned Sections

To create a new section with the same effect:

```jsx
import { useParallax } from '../hooks/useParallax'

export default function MySection() {
  const { wrapperRef, progress } = useParallax()

  return (
    <div ref={wrapperRef} className="min-h-[200vh]">       {/* scroll room */}
      <section className="sticky top-0 h-screen overflow-hidden">
        {/* Animated elements — use progress to drive transforms */}
        <div style={{ transform: `translateY(${progress * 500}px)` }}>
          moves down 500px over the scroll
        </div>
        {/* Static content — no transform */}
        <p>This stays in place</p>
      </section>
    </div>
  )
}
```

Adjust `min-h-[200vh]` to control how long the section stays pinned (e.g. `300vh` = 2 viewports of scroll room).
