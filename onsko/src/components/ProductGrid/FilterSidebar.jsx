export default function FilterSidebar({ filters, activeFilter, onFilterChange }) {
  return (
    <aside className="w-full md:w-56 shrink-0">
      <h3 className="font-display text-xl font-bold text-forest mb-4">Shop by</h3>
      <ul className="flex md:flex-col gap-2 flex-wrap">
        {filters.map((f) => (
          <li key={f.key}>
            <button
              onClick={() => onFilterChange(f.key)}
              className={`font-body text-sm px-3 py-1.5 rounded-full transition-colors ${
                activeFilter === f.key
                  ? 'bg-terracotta text-white'
                  : 'text-forest/70 hover:text-terracotta hover:bg-terracotta/10'
              }`}
            >
              {f.label}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  )
}
