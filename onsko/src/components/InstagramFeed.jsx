import { instagramPosts } from '../data/instagramPosts'

export default function InstagramFeed() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-10">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-forest">
          Follow Us on Instagram
        </h2>
        <p className="font-body text-terracotta font-semibold mt-2 text-lg">
          #onsko_beauty
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {instagramPosts.map((url, i) => (
          <a
            key={i}
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="aspect-square rounded-2xl overflow-hidden"
          >
            <img
              src={url}
              alt={`Instagram post ${i + 1}`}
              className="w-full h-full object-cover hover:brightness-90 transition-all duration-300"
              loading="lazy"
            />
          </a>
        ))}
      </div>
    </section>
  )
}
