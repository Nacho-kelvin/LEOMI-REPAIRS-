import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'

const INTERVAL = 3000 // a new photo every 3 seconds
const SWIPE_MIN = 45 // pixels of horizontal travel that count as a swipe

/**
 * Full-width photo hero. Photos crossfade (about 500 ms) every 3 seconds. The next photos are
 * preloaded so there is never a blank frame. Playback pauses on mouse hover, keyboard focus, when
 * the tab or the hero is out of view, and never auto-plays for visitors who prefer reduced motion.
 * Swipe left or right on touch screens; the dots and the pause button work with the keyboard.
 * Children (the headline and buttons) sit over the photos.
 */
export default function HeroPhotoSlider({ slides, labelledBy, children }) {
  const reduce = useReducedMotion()
  const rootRef = useRef(null)
  const touch = useRef(null)
  const inView = useInView(rootRef, { amount: 0.25 })
  const n = slides.length
  const [index, setIndex] = useState(0)
  const [userPaused, setUserPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [tabHidden, setTabHidden] = useState(false)

  const playing = !reduce && !userPaused && !hovered && !focused && !tabHidden && inView
  const go = (i) => setIndex(((i % n) + n) % n)

  // Advance after 3 seconds; manual navigation restarts the count because `index` is a dependency.
  useEffect(() => {
    if (!playing) return undefined
    const t = setTimeout(() => setIndex((i) => (i + 1) % n), INTERVAL)
    return () => clearTimeout(t)
  }, [playing, index, n])

  // Preload the next two photos so the crossfade never shows an empty frame.
  useEffect(() => {
    for (let k = 1; k <= 2; k += 1) {
      const img = new Image()
      img.decoding = 'async'
      const next = slides[(index + k) % n]
      if (next.srcSet) { img.sizes = next.sizes; img.srcset = next.srcSet }
      img.src = next.src
    }
  }, [index, n, slides])

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  const onTouchStart = (e) => { const t = e.touches[0]; touch.current = { x: t.clientX, y: t.clientY } }
  const onTouchEnd = (e) => {
    if (!touch.current) return
    const t = e.changedTouches[0]
    const dx = t.clientX - touch.current.x
    const dy = t.clientY - touch.current.y
    touch.current = null
    if (Math.abs(dx) > SWIPE_MIN && Math.abs(dx) > Math.abs(dy) * 1.3) go(index + (dx < 0 ? 1 : -1))
  }

  return (
    <section
      ref={rootRef}
      className="hero hero--photo"
      aria-labelledby={labelledBy}
      aria-roledescription="carousel"
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHovered(true) }}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse') setHovered(false) }}
      onFocusCapture={(e) => { if (e.target.matches?.(':focus-visible')) setFocused(true) }}
      onBlurCapture={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false) }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="hp-slides" aria-live={playing ? 'off' : 'polite'}>
        {slides.map((s, i) => (
          <div
            key={s.src}
            className={`hp-slide${i === index ? ' is-active' : ''}${s.fit === 'frame' ? ' hp-slide--frame' : ''}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${n}`}
            aria-hidden={i !== index}
          >
            {s.fit === 'frame' ? (
              <>
                <img className="hp-slide__bg" src={s.src} alt="" aria-hidden="true" decoding="async" loading={i < 2 ? 'eager' : 'lazy'} />
                <div className="hp-slide__frame" style={{ '--ar': s.ratio }}>
                  <img
                    className="hp-slide__img"
                    src={s.src}
                    srcSet={s.srcSet}
                    sizes={s.sizes}
                    alt={s.alt}
                    style={{ objectPosition: s.position }}
                    decoding="async"
                    loading={i < 2 ? 'eager' : 'lazy'}
                    fetchpriority={i === 0 ? 'high' : 'auto'}
                  />
                </div>
              </>
            ) : (
              <img
                className="hp-slide__img"
                src={s.src}
                alt={s.alt}
                style={{ objectPosition: s.position }}
                decoding="async"
                loading={i < 2 ? 'eager' : 'lazy'}
                fetchpriority={i === 0 ? 'high' : 'auto'}
              />
            )}
          </div>
        ))}
      </div>
      <div className="hp-overlay" aria-hidden="true" />

      <div className="container hp-content">{children}</div>

      <div className="container hp-controls">
        <div className="hp-dots" role="group" aria-label="Choose a photo">
          {slides.map((s, i) => (
            <button key={s.src} type="button" className={`hp-dot${i === index ? ' is-active' : ''}`} aria-label={`Show photo ${i + 1} of ${n}`} aria-current={i === index ? 'true' : undefined} onClick={() => go(i)}><span /></button>
          ))}
        </div>
        {!reduce && (
          <button type="button" className="hp-pause" onClick={() => setUserPaused((p) => !p)} aria-label={userPaused ? 'Play slideshow' : 'Pause slideshow'}>
            {userPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          </button>
        )}
      </div>
    </section>
  )
}
