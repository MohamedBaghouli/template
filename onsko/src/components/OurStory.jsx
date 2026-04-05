import { useParallax } from '../hooks/useParallax'

/* Decorative flower SVG sticker */
function FlowerSticker({ className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="40" cy="18" rx="12" ry="16" fill="#F4A261" opacity="0.6" />
      <ellipse cx="40" cy="62" rx="12" ry="16" fill="#F4A261" opacity="0.6" />
      <ellipse cx="18" cy="40" rx="16" ry="12" fill="#E76F51" opacity="0.5" />
      <ellipse cx="62" cy="40" rx="16" ry="12" fill="#E76F51" opacity="0.5" />
      <ellipse cx="23" cy="23" rx="12" ry="14" transform="rotate(-45 23 23)" fill="#F4A261" opacity="0.4" />
      <ellipse cx="57" cy="57" rx="12" ry="14" transform="rotate(-45 57 57)" fill="#F4A261" opacity="0.4" />
      <ellipse cx="57" cy="23" rx="12" ry="14" transform="rotate(45 57 23)" fill="#E76F51" opacity="0.4" />
      <ellipse cx="23" cy="57" rx="12" ry="14" transform="rotate(45 23 57)" fill="#E76F51" opacity="0.4" />
      <circle cx="40" cy="40" r="10" fill="#D45B2A" />
    </svg>
  )
}

/* Hand-drawn organic blob – top-left style */
function BlobTopLeft({ className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M60 10 C20 25, 5 70, 15 110 C25 155, 55 190, 100 200 C140 208, 175 180, 188 140 C198 105, 190 60, 160 35 C135 14, 95 0, 60 10Z"
        stroke="#2D3B2D"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.25"
      />
      <path
        d="M75 30 C45 42, 30 78, 38 112 C46 148, 70 172, 105 178 C135 183, 160 162, 170 130 C178 102, 172 68, 148 50 C128 35, 100 22, 75 30Z"
        stroke="#2D3B2D"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.15"
      />
    </svg>
  )
}

/* Hand-drawn organic blob – top-right style */
function BlobTopRight({ className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 180 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M90 5 C130 8, 165 35, 172 75 C180 120, 160 165, 120 185 C85 200, 40 190, 18 155 C0 125, 5 80, 30 50 C50 25, 55 3, 90 5Z"
        stroke="#2D3B2D"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.22"
      />
      <path
        d="M88 25 C118 28, 145 48, 150 80 C156 115, 142 148, 112 164 C86 176, 52 170, 36 142 C22 118, 26 85, 44 62 C58 44, 62 23, 88 25Z"
        stroke="#2D3B2D"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.12"
      />
    </svg>
  )
}

export default function OurStory() {
  const { wrapperRef, progress } = useParallax()

  // Flowers drift down as progress goes 0→1  (px travel distance)
  const drift = progress * window.innerHeight

  return (
    // Tall wrapper gives scroll room — section stays pinned for 1 extra viewport height
    <div ref={wrapperRef} className="min-h-[200vh]">
      <section className="sticky top-0 h-screen bg-periwinkle overflow-hidden flex items-center">
        {/* Decorative flowers — drift DOWN as you scroll */}
        <FlowerSticker
          className="absolute top-8 left-8 w-20 h-20 pointer-events-none opacity-70 will-change-transform"
          style={{ transform: `rotate(12deg) translateY(${drift * 0.9}px)` }}
        />
        <FlowerSticker
          className="absolute top-12 right-12 w-28 h-28 pointer-events-none opacity-50 will-change-transform"
          style={{ transform: `rotate(-12deg) translateY(${drift * 1.1}px)` }}
        />
        <FlowerSticker
          className="absolute top-1/3 right-1/4 w-16 h-16 pointer-events-none opacity-40 will-change-transform"
          style={{ transform: `rotate(45deg) translateY(${drift * 0.7}px)` }}
        />

        {/* Blob outlines — drift at different speeds */}
        <BlobTopLeft
          className="absolute -top-6 -left-10 w-48 h-52 pointer-events-none will-change-transform"
          style={{ transform: `translateY(${drift * 1.3}px)` }}
        />
        <BlobTopRight
          className="absolute -top-4 -right-8 w-44 h-48 pointer-events-none will-change-transform"
          style={{ transform: `translateY(${drift * 1.0}px)` }}
        />
        <BlobTopLeft
          className="absolute top-1/2 left-1/3 w-36 h-40 pointer-events-none will-change-transform"
          style={{ transform: `rotate(180deg) translateY(${drift * 0.8}px)` }}
        />

        {/* Content — stays in place while section is pinned */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12 relative z-10 w-full">
          {/* Text */}
          <div className="flex-1">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-forest leading-tight">
              born from a passion for beauty rituals
            </h2>
            <p className="font-body text-forest/70 text-lg mt-6 max-w-lg">
              At onsko, we believe skincare should be a celebration — playful, effective, and rooted
              in nature. Our ingredients are ethically sourced and our formulas are always cruelty-free.
            </p>
            <a
              href="#about"
              className="inline-block mt-8 border-2 border-terracotta text-terracotta font-body font-semibold px-8 py-3 rounded-full hover:bg-terracotta hover:text-white transition-colors"
            >
              Learn More
            </a>
          </div>

          {/* Overlapping images */}
          <div className="flex-1 relative min-h-[400px] w-full">
            <img
              src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=500&q=80"
              alt="Model with skincare product"
              className="absolute top-0 left-0 w-60 h-72 object-cover rounded-2xl shadow-lg rotate-3"
              loading="lazy"
            />
            <img
              src="https://images.unsplash.com/photo-1612817288484-6f916006741a?w=500&q=80"
              alt="Skincare routine"
              className="absolute top-16 left-36 sm:left-44 w-56 h-68 object-cover rounded-2xl shadow-xl -rotate-2 z-10"
              loading="lazy"
            />
            <img
              src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500&q=80"
              alt="Natural ingredients"
              className="absolute top-40 left-12 w-48 h-56 object-cover rounded-2xl shadow-md rotate-6"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
