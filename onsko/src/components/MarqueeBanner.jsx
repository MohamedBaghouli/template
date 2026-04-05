/* Flower SVG separator used between marquee text items */
function FlowerIcon() {
  return (
    <svg className="w-5 h-5 mx-4 inline-block shrink-0" viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="12" r="3" />
      <ellipse cx="12" cy="5" rx="3" ry="4" />
      <ellipse cx="12" cy="19" rx="3" ry="4" />
      <ellipse cx="5" cy="12" rx="4" ry="3" />
      <ellipse cx="19" cy="12" rx="4" ry="3" />
    </svg>
  )
}

function MarqueeContent() {
  const items = Array.from({ length: 8 })
  return (
    <div className="flex items-center shrink-0">
      {items.map((_, i) => (
        <span key={i} className="flex items-center whitespace-nowrap">
          <span className="font-body font-semibold text-sm uppercase tracking-widest">
            Free shipping on orders over $50
          </span>
          <FlowerIcon />
        </span>
      ))}
    </div>
  )
}

export default function MarqueeBanner() {
  return (
    <div className="bg-lime text-forest py-3 overflow-hidden rounded-t-3xl shadow-[0_-10px_30px_rgba(0,0,0,0.08)]">
      <div className="flex animate-marquee">
        <MarqueeContent />
        <MarqueeContent />
      </div>
    </div>
  )
}
