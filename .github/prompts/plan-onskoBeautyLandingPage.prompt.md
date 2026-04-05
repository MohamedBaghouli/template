# Plan: Onsko Beauty Brand Landing Page (React + Vite + Tailwind)

## Overview
Single-page React app for "onsko" beauty brand. Vite + React toolchain, Tailwind CSS v3 for styling, vanilla JS custom cursor hook, Unsplash image URLs for placeholders. Delivered as clean component files + a Developer README.md.

---

## Design Tokens (tailwind.config.js)

Colors:
- `offwhite`: #FAF8F4 (main background)
- `periwinkle`: #D6E3F8 (Our Story section bg)
- `forest`: #1A3A2A (Footer bg)
- `terracotta`: #D45B2A (primary brand / buttons / logo)
- `lime`: #BFFF00 (marquee banner bg)
- `blue-card`: #D0D9E8 (product card bg)

Fonts (Google Fonts in index.html via <link>):
- Display/Headings: Playfair Display (Bold 700, 900)
- Body/Nav: Inter (400, 500, 600, 700)

Tailwind custom keyframes:
- `marquee`: 0% translateX(0%) → 100% translateX(-50%)
- Animation: `marquee 30s linear infinite`

---

## File Tree

```
onsko/
├── index.html                      ← Google Fonts links, cursor: none on body
├── vite.config.js
├── tailwind.config.js              ← custom colors, fonts, keyframes
├── postcss.config.js
├── package.json
├── README.md                       ← Developer README
├── public/
└── src/
    ├── main.jsx
    ├── index.css                   ← @tailwind base/components/utilities, body cursor:none
    ├── App.jsx                     ← Assembles all sections + CustomCursor
    ├── hooks/
    │   └── useCustomCursor.js      ← useRef + mousemove, RAF, direct DOM mutation
    ├── data/
    │   ├── products.js             ← Array of {id, name, price, category, badge, imageUrl}
    │   └── instagramPosts.js       ← Array of Unsplash URLs
    └── components/
        ├── AnnouncementBar.jsx
        ├── Navbar.jsx
        ├── HeroSection.jsx
        ├── ProductGrid/
        │   ├── ProductGrid.jsx     ← State: activeFilter
        │   ├── FilterSidebar.jsx   ← Props: filters, activeFilter, onFilterChange
        │   └── ProductCard.jsx     ← Props: product object
        ├── MarqueeBanner.jsx
        ├── ShopByCategory.jsx
        ├── OurStory.jsx
        ├── InstagramFeed.jsx
        ├── Footer.jsx
        └── CustomCursor.jsx        ← SVG flower, position via cursorRef style
```

---

## Component Specs

### AnnouncementBar
- Thin bar (~36px), terracotta bg, white text, centered
- Text: "✨ Free shipping on orders over $50 | Use code ONSKO15 for 15% off"

### Navbar
- sticky top-0, white/offwhite bg, z-50
- Logo: "onsko" in Playfair Display bold terracotta
- Center: nav links (Home / Shop / About / Blog) in Inter, hover:text-terracotta/70
- Right: "Log In" text + wishlist heart icon + cart bag icon + search icon
- All icons: simple SVG inline or Heroicons-style

### HeroSection
- Full-width, ~90vh height
- Background: Unsplash beauty/skincare image (two models, green tube aesthetic)
  URL: https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1600
- Overlay: slight dark gradient bottom-left
- Text "shine on" — Playfair Display, ~7xl, white, font-bold, bottom-left padding

### ProductGrid
- Two-column layout: FilterSidebar (w-1/4) + card grid (w-3/4)
- FilterSidebar: list items [All Products, Face Care, Body Care, Lip Care, Best Sellers]
  Active item: terracotta text + left border
- ProductCard (6 total in data):
  - bg-blue-card, rounded-2xl, overflow-hidden
  - Product image (Unsplash cosmetics/skincare URLs)
  - Badge pill (absolute top-right): "Best Seller" (terracotta) or "New" (lime text on dark)
  - Product name (Inter semi-bold), price (terracotta)
  - hover: scale-105 transition-transform duration-300

### MarqueeBanner
- bg-lime, overflow-hidden, py-3
- Inner: flex row with text repeated ×8 + flower emoji/SVG separators
- Two identical content divs side-by-side → animate-marquee on wrapper
- Text: "Free shipping on orders over $50" separated by ✿ flower icons

### ShopByCategory
- Section heading: "Shop by Category"
- 3-column grid of large square cards (Face / Body / Hair)
- Each card: relative overflow-hidden rounded-3xl
  - Full-cover Unsplash image
  - Pill button overlay: absolute bottom-4 left-1/2 -translate-x-1/2
    bg-white text-forest font-semibold rounded-full px-6 py-2
  - Card hover: scale image slightly (group-hover:scale-105)

### OurStory
- bg-periwinkle, min-h screen, position: relative overflow-hidden
- Large bold Playfair Display text: "born from a passion for beauty rituals..."
- 2-3 Unsplash model/skincare images absolutely positioned, overlapping, rounded-2xl
- Decorative flower SVGs: absolute positioned, pastel fills, pointer-events-none
  (small flower shapes scattered around section)

### InstagramFeed
- Heading: "Follow Us on Instagram" + "#onsko_beauty" in terracotta
- 4-column grid (sm: 2-col) of 8 square images, rounded-2xl, overflow-hidden
- Each image: hover brightness-90 transition
- Unsplash beauty/lifestyle URLs

### Footer
- bg-forest text-white
- 3 columns:
  1. Policy: Privacy Policy, Terms & Conditions, Shipping Policy, Returns
  2. Contact: Email, Phone, Address, Social links
  3. Newsletter: input + subscribe button (terracotta bg)
- Bottom bar: copyright "© 2026 Onsko. All rights reserved."

### CustomCursor
- Fixed div, z-[9999], pointer-events-none
- Inner SVG: 5-petal flower shape, terracotta fill, ~32×32px
- `cursorRef` attached to the wrapper div
- `useCustomCursor` hook: mousemove → direct `cursorRef.current.style.transform = translate3d(x, y, 0)`
  (uses useRef for cursor element ref, no state to avoid re-renders)
- Center on hotspot: margin-top/left: -16px (half of 32px)

---

## Implementation Phases

### Phase 1 — Scaffolding (sequential)
1. `npm create vite@latest onsko -- --template react`
2. Install deps: `npm install -D tailwindcss postcss autoprefixer`
3. `npx tailwindcss init -p`
4. Configure `tailwind.config.js` with custom colors, fonts, keyframes
5. Add Google Fonts `<link>` tags to `index.html`
6. Set `body { cursor: none; }` in `src/index.css`

### Phase 2 — Data & Hook (parallel)
7. Create `src/data/products.js` — 6 product objects with Unsplash URLs
8. Create `src/data/instagramPosts.js` — 8 Unsplash URLs
9. Create `src/hooks/useCustomCursor.js`

### Phase 3 — Components (largely parallel within phase)
Build in render order (each component is independent):
10. AnnouncementBar
11. Navbar
12. HeroSection
13. FilterSidebar + ProductCard + ProductGrid (ProductGrid depends on sub-components)
14. MarqueeBanner
15. ShopByCategory
16. OurStory
17. InstagramFeed
18. Footer
19. CustomCursor

### Phase 4 — Assembly & Polish
20. Wire all components in `App.jsx`
21. Test filter interaction in ProductGrid (activeFilter state)
22. Verify marquee loop is seamless
23. Verify cursor hides system cursor and renders flower SVG

### Phase 5 — Documentation
24. Write `README.md` (setup commands, folder structure, design tokens, run/build instructions)

---

## Verification
1. `npm run dev` — dev server starts on localhost:5173 with no console errors
2. Custom cursor flower follows mouse, no system cursor visible
3. Marquee scrolls infinitely without jump/reset flash
4. Product filter sidebar filters cards correctly
5. All sections visible and correctly spaced on desktop (1440px) and mobile (375px)
6. Tailwind responsive modifiers (sm:, md:, lg:) applied to grids (2-col → 4-col)
7. `npm run build` — clean build output with no TypeScript/ESLint errors

---

## Scope Boundaries
- Included: All 9 sections, custom cursor, marquee, hover interactions, responsive layout, README
- Excluded: Real checkout/cart logic, backend/API, auth, real Instagram API, animations library
- Images: Unsplash source URLs (remote, no download needed)
