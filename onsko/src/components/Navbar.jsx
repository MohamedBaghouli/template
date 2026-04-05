import { useState } from 'react'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const links = ['Home', 'Shop', 'About', 'Blog']

  return (
    <nav className="sticky top-0 z-50 bg-offwhite/95 backdrop-blur-sm border-b border-terracotta/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#" className="font-display text-2xl font-bold text-terracotta lowercase tracking-tight">
          onsko
        </a>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="font-body text-sm font-medium text-terracotta hover:text-terracotta/60 transition-colors"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-5">
          <a href="#" className="hidden sm:block font-body text-sm text-terracotta hover:text-terracotta/60 transition-colors">
            Log In
          </a>

          {/* Wishlist icon */}
          <button aria-label="Wishlist" className="text-terracotta hover:text-terracotta/60 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>

          {/* Cart icon */}
          <button aria-label="Cart" className="text-terracotta hover:text-terracotta/60 transition-colors relative">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span className="absolute -top-1 -right-2 bg-lime text-forest text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
              2
            </span>
          </button>

          {/* Search icon */}
          <button aria-label="Search" className="text-terracotta hover:text-terracotta/60 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          {/* Mobile hamburger */}
          <button
            aria-label="Menu"
            className="md:hidden text-terracotta"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-offwhite border-t border-terracotta/10 px-4 pb-4">
          <ul className="flex flex-col gap-3 pt-3">
            {links.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  className="font-body text-base text-terracotta hover:text-terracotta/60 transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link}
                </a>
              </li>
            ))}
            <li>
              <a href="#" className="font-body text-base text-terracotta sm:hidden">Log In</a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  )
}
