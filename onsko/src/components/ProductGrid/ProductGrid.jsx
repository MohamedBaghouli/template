import { products } from '../../data/products'
import ProductCard from './ProductCard'

export default function ProductGrid() {
  return (
    // min-h creates scroll room; the section inside is sticky
    <div className="min-h-[200vh]">
      <section id="shop" className="sticky top-0 z-0 bg-offwhite pt-8 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header row */}
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-forest lowercase">
              best sellers
            </h2>
            <a
              href="#shop"
              className="border border-forest text-forest font-body font-medium text-sm px-5 py-2 rounded-full hover:bg-forest hover:text-white transition-colors"
            >
              view more
            </a>
          </div>

          {/* 4-column product cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
