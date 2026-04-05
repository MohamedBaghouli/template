const categories = [
  {
    name: 'Face',
    imageUrl: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&q=80',
  },
  {
    name: 'Body',
    imageUrl: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&q=80',
  },
  {
    name: 'Hair',
    imageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80',
  },
]

export default function ShopByCategory() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-forest mb-10 text-center">
        Shop by Category
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <a
            key={cat.name}
            href="#"
            className="group relative aspect-square rounded-3xl overflow-hidden"
          >
            <img
              src={cat.imageUrl}
              alt={cat.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
            <span className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white text-forest font-body font-semibold px-6 py-2.5 rounded-full text-sm shadow-lg">
              {cat.name}
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
