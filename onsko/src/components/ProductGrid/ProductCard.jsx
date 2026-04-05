export default function ProductCard({ product }) {
  return (
    <div className="flex flex-col">
      <div className="relative bg-blue-card rounded-2xl overflow-hidden">

        {/* Badge top-left */}
        {product.badge && (
          <span className="absolute top-3 left-3 z-10 bg-white/80 backdrop-blur-sm text-forest text-xs font-body font-medium px-3 py-1 rounded-sm">
            {product.badge}
          </span>
        )}

        {/* Product image — tall aspect ratio to match reference */}
        <div className="aspect-[3/4] overflow-hidden">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      </div>

      {/* Name below the card */}
      <h4 className="font-body text-forest text-sm mt-3 lowercase">{product.name}</h4>
    </div>
  )
}
