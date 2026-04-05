import { useEffect, useRef, useState } from 'react'

/**
 * Hook that tracks how far a section has scrolled past its sticky point.
 * Returns a progress value 0→1 where:
 *   0 = section just entered viewport (fully visible)
 *   1 = section has fully scrolled away (collapsed)
 *
 * The outer wrapper must be taller than the viewport to create scroll room.
 * The inner sticky element pins while the wrapper scrolls through.
 */
export function useGarageDoor(scrollDistance = 600) {
  const wrapperRef = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const el = wrapperRef.current
    if (!el) return

    let ticking = false

    const onScroll = () => {
      if (ticking) return
      ticking = true

      requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect()
        // How far the top of the wrapper has scrolled above the viewport top
        const scrolled = -rect.top
        // Clamp between 0 and 1
        const p = Math.min(Math.max(scrolled / scrollDistance, 0), 1)
        setProgress(p)
        ticking = false
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll() // initial calculation

    return () => window.removeEventListener('scroll', onScroll)
  }, [scrollDistance])

  return { wrapperRef, progress }
}
