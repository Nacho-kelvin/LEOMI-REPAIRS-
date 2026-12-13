import { Children, useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

/**
 * Swipeable, scroll-snapping slider that only applies below a breakpoint.
 * `breakpoint="sm"` slides under 640px; `"md"` slides under 900px. Above that the
 * children fall back to whatever grid `trackClassName` provides.
 * Native scrolling means touch swipe, trackpad and keyboard arrows work with no library.
 */
export default function Slider({ label, breakpoint = 'sm', trackClassName = '', autoplay = 0, children }) {
  const trackRef = useRef(null)
  const items = Children.toArray(children)
  const [active, setActive] = useState(0)

  const update = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    const kids = [...el.children]
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) return setActive(kids.length - 1)
    let best = 0
    let min = Infinity
    kids.forEach((k, i) => {
      const d = Math.abs(k.offsetLeft - el.scrollLeft)
      if (d < min) { min = d; best = i }
    })
    setActive(best)
  }, [])

  useEffect(() => {
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  // Optional auto-advance: only while the track is actually a slider (it overflows), paused on touch,
  // hover or focus, when the tab is hidden, and never for visitors who prefer reduced motion.
  const paused = useRef(false)
  useEffect(() => {
    if (!autoplay || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const el = trackRef.current
    const stop = () => { paused.current = true }
    const go = () => { paused.current = false }
    el.addEventListener('touchstart', stop, { passive: true })
    el.addEventListener('pointerdown', stop)
    el.addEventListener('mouseenter', stop)
    el.addEventListener('mouseleave', go)
    el.addEventListener('focusin', stop)
    el.addEventListener('focusout', go)
    const id = setInterval(() => {
      if (paused.current || document.hidden || el.scrollWidth <= el.clientWidth + 4) return
      const r = el.getBoundingClientRect()
      if (r.bottom < 0 || r.top > window.innerHeight) return
      const kids = [...el.children]
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
      const next = atEnd ? kids[0] : kids[Math.min(kids.length - 1, active + 1)]
      el.scrollTo({ left: next.offsetLeft, behavior: 'smooth' })
    }, autoplay)
    return () => {
      clearInterval(id)
      el.removeEventListener('touchstart', stop); el.removeEventListener('pointerdown', stop)
      el.removeEventListener('mouseenter', stop); el.removeEventListener('mouseleave', go)
      el.removeEventListener('focusin', stop); el.removeEventListener('focusout', go)
    }
  }, [autoplay, active])

  const goTo = (i) => {
    const el = trackRef.current
    const kid = el?.children[Math.max(0, Math.min(items.length - 1, i))]
    if (kid) el.scrollTo({ left: kid.offsetLeft, behavior: 'smooth' })
  }

  return (
    <div className={`slider slider--${breakpoint}`} role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={trackRef}
        className={`slider__track ${trackClassName}`}
        onScroll={update}
        tabIndex={0}
        aria-label={`${label}, swipe or use arrow keys`}
      >
        {items.map((child, i) => (
          <div className="slider__item" key={i} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${items.length}`}>
            {child}
          </div>
        ))}
      </div>
      <div className="slider__controls">
        <button type="button" className="slider__btn" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous">
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <div className="slider__dots">
          {items.map((_, i) => (
            <button
              type="button"
              key={i}
              className={`slider__dot${i === active ? ' is-active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === active ? 'true' : undefined}
            />
          ))}
        </div>
        <button type="button" className="slider__btn" onClick={() => goTo(active + 1)} disabled={active === items.length - 1} aria-label="Next">
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
