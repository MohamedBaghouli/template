# Onsko — Beauty Brand Landing Page

A modern, playful beauty brand landing page built with **React**, **Vite**, and **Tailwind CSS v3**.

## Quick Start

```bash
cd onsko
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
npm run preview   # preview the production build locally
```

## Project Structure

```
onsko/
├── index.html                   # Google Fonts, entry point
├── tailwind.config.js           # Custom design tokens
├── vite.config.js
├── postcss.config.js
└── src/
    ├── main.jsx                 # React root
    ├── index.css                # Tailwind directives + global styles
    ├── App.jsx                  # Page assembly
    ├── hooks/
    │   └── useCustomCursor.js   # Flower cursor (direct DOM, no re-renders)
    ├── data/
    │   ├── products.js          # Product catalog + filter list
    │   └── instagramPosts.js    # Instagram image URLs
    └── components/
        ├── AnnouncementBar.jsx
        ├── Navbar.jsx
        ├── HeroSection.jsx
        ├── ProductGrid/
        │   ├── ProductGrid.jsx
        │   ├── FilterSidebar.jsx
        │   └── ProductCard.jsx
        ├── MarqueeBanner.jsx
        ├── ShopByCategory.jsx
        ├── OurStory.jsx
        ├── InstagramFeed.jsx
        ├── Footer.jsx
        └── CustomCursor.jsx
```

## Design Tokens

| Token        | Hex       | Usage                  |
|-------------|-----------|------------------------|
| `offwhite`   | `#FAF8F4` | Main background        |
| `periwinkle` | `#D6E3F8` | Our Story section      |
| `forest`     | `#1A3A2A` | Footer, headings       |
| `terracotta` | `#D45B2A` | Buttons, logo, accents |
| `lime`       | `#BFFF00` | Marquee banner         |
| `blue-card`  | `#D0D9E8` | Product card bg        |

**Fonts:** Playfair Display (headings) · Inter (body/nav)

## Key Features

- **Custom flower cursor** — SVG flower tracks mouse via `translate3d`, system cursor hidden
- **Infinite marquee** — CSS keyframe `translateX(-50%)` on duplicated content blocks
- **Product filter** — Client-side filter by category with animated card transitions
- **Fully responsive** — Mobile hamburger nav, grid collapse on small screens
- **Hover micro-interactions** — Card scale, image zoom, link color transitions
