export default function HeroSection() {
  return (
    <section className="relative w-full h-[90vh] overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1600&q=80"
        alt="Two models holding green skincare tube"
        className="w-full h-full object-cover"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

      {/* Hero text */}
      <div className="absolute bottom-12 left-6 sm:left-12 lg:left-20">
        <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl font-black text-white leading-none tracking-tight">
          shine
          <br />
          on
        </h1>
        <p className="mt-4 text-white/80 font-body text-lg max-w-md">
          Discover radiant skincare rituals crafted for every glow.
        </p>
        <a
          href="#shop"
          className="inline-block mt-6 bg-terracotta hover:bg-terracotta/90 text-white font-body font-semibold px-8 py-3 rounded-full transition-colors"
        >
          Shop Now
        </a>
      </div>
    </section>
  )
}
