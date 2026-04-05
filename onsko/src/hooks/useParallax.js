import { useEffect, useRef, useState } from 'react'

/**
 * Pins a section on screen while returning a 0→1 scroll progress.
 * Decorative elements use `progress` to animate (e.g. flowers drift down).
 * Once progress reaches 1 the section naturally scrolls away.
 *
 * The OUTER wrapper needs extra height for scroll room (handled in JSX).
 * The INNER sticky element stays pinned at top:0.
 */
export function useParallax() {
  const wrapperRef = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let ticking = false

    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        if (!wrapperRef.current) { ticking = false; return }
        const rect = wrapperRef.current.getBoundingClientRect()
        const windowH = window.innerHeight
        // scrollable distance = wrapper height minus one viewport
        const scrollable = rect.height - windowH
        if (scrollable <= 0) { setProgress(0); ticking = false; return }
        // how far we've scrolled past the wrapper top
        const scrolled = -rect.top
        const p = Math.min(1, Math.max(0, scrolled / scrollable))
        setProgress(p)
        ticking = false
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return { wrapperRef, progress }
}
