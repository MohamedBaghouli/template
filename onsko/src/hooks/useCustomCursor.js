import { useEffect, useRef, useCallback } from 'react'

/**
 * Custom cursor hook with:
 * 1. Smooth trailing via lerp interpolation (requestAnimationFrame)
 * 2. Contextual color detection — reads bg luminance under the pointer
 * 3. Hide/show on mouse leave/enter
 *
 * Returns { cursorRef, colorRef } — attach cursorRef to wrapper, colorRef to SVG paths
 */
export function useCustomCursor(lerpFactor = 0.12) {
  const cursorRef = useRef(null)
  // Current interpolated position
  const pos = useRef({ x: 0, y: 0 })
  // Target (actual mouse) position
  const target = useRef({ x: 0, y: 0 })
  // Animation frame ID
  const rafId = useRef(null)
  // Current color mode: 'light' or 'dark'
  const colorMode = useRef('light')
  // Whether mouse is inside viewport
  const visible = useRef(true)

  // Detect if the element under the mouse has a dark background
  const detectBackground = useCallback((x, y) => {
    const el = cursorRef.current
    if (!el) return

    // Temporarily hide cursor so elementFromPoint doesn't hit it
    el.style.display = 'none'
    const target = document.elementFromPoint(x, y)
    el.style.display = ''

    if (!target) return

    // Walk up the DOM to find a bg color
    let node = target
    let bgColor = null
    while (node && node !== document.documentElement) {
      const computed = getComputedStyle(node)
      const bg = computed.backgroundColor
      // Skip transparent
      if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
        bgColor = bg
        break
      }
      node = node.parentElement
    }

    if (!bgColor) return

    // Parse rgb(a) to get luminance
    const match = bgColor.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/)
    if (!match) return

    const r = parseInt(match[1])
    const g = parseInt(match[2])
    const b = parseInt(match[3])
    // Relative luminance (perceived brightness)
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255

    const newMode = luminance < 0.45 ? 'dark' : 'light'
    if (newMode !== colorMode.current) {
      colorMode.current = newMode
      // Update SVG petal colors
      const petals = el.querySelectorAll('[data-petal]')
      const center = el.querySelector('[data-center]')
      if (newMode === 'dark') {
        petals.forEach((p) => (p.setAttribute('fill', '#FFFFFF')))
        if (center) center.setAttribute('fill', '#1A3A2A')
      } else {
        petals.forEach((p) => (p.setAttribute('fill', '#4CAF50')))
        if (center) center.setAttribute('fill', '#FFFFFF')
      }
    }
  }, [])

  useEffect(() => {
    const el = cursorRef.current
    if (!el) return

    // Throttle color detection — every 8 frames (~130ms at 60fps)
    let frameCount = 0

    const animate = () => {
      // Lerp toward target
      pos.current.x += (target.current.x - pos.current.x) * lerpFactor
      pos.current.y += (target.current.y - pos.current.y) * lerpFactor

      // Apply position via CSS custom properties (spin keyframe reads these)
      el.style.setProperty('--x', pos.current.x + 'px')
      el.style.setProperty('--y', pos.current.y + 'px')

      // Contextual color detection (throttled)
      frameCount++
      if (frameCount % 8 === 0) {
        detectBackground(target.current.x, target.current.y)
      }

      rafId.current = requestAnimationFrame(animate)
    }

    const onMouseMove = (e) => {
      target.current.x = e.clientX
      target.current.y = e.clientY
    }

    const onMouseLeave = () => {
      visible.current = false
      el.style.opacity = '0'
    }

    const onMouseEnter = () => {
      visible.current = true
      el.style.opacity = '1'
    }

    // Start animation loop
    rafId.current = requestAnimationFrame(animate)

    window.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseleave', onMouseLeave)
    document.addEventListener('mouseenter', onMouseEnter)

    return () => {
      cancelAnimationFrame(rafId.current)
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
      document.removeEventListener('mouseenter', onMouseEnter)
    }
  }, [lerpFactor, detectBackground])

  return cursorRef
}
