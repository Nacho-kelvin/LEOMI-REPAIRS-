import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Pause, Play } from 'lucide-react'
import { getIcon } from './icons'

const INTERVAL = 3000 // autoplay: a new photo every 3 seconds

/**
 * Crossfading hero slideshow. Slide 0 is the portrait (no overlays, so the face is never covered).
 * Autoplay pauses on hover, touch and keyboard focus, can be paused with a button, and never
 * starts for visitors who prefer reduced motion.
 */
export default function HeroSlideshow({ slides }) {
  const [index, setIndex] = useState(0)
  const [prev, setPrev] = useState(-1)
  const [userPaused, setUserPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [hold, setHold] = useState(false)
  const [hidden, setHidden] = useState(false)
  const touchX = useRef(null)
  const playing = !userPaused && !hold && !hidden

  useEffect(() => {
    const onVis = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  useEffect(() => {
    if (!playing) return undefined
    const t = setTimeout(() => goTo((index + 1) % slides.length), INTERVAL)
    return () => clearTimeout(t)
  }, [playing, index, slides.length])

  useEffect(() => {
    const next = new Image()
    next.decoding = 'async'
    next.src = slides[(index + 1) % slides.length].src
  }, [index, slides])

  // Remember the outgoing slide so it stays visible underneath until the new one has fully faded in (never a blank frame).
  const goTo = (next) => {
    setIndex((cur) => {
      if (next !== cur) setPrev(cur)
      return next
    })
  }
  const go = (i) => goTo((i + slides.length) % slides.length)

  return (
    <div
      className="slideshow"
      role="region"
      aria-roledescription="carousel"
      aria-label="Appliance repair photos"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; setHold(true) }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - (touchX.current ?? 0)
        if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1))
        setHold(false)
      }}
    >
      {slides.map((s, i) => {
        const Icon = s.icon ? getIcon(s.icon) : null
        return (
          <div
            key={s.src}
            className={`slide${i === index ? ' is-active' : ''}${i === prev ? ' is-prev' : ''}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            aria-hidden={i === index ? undefined : 'true'}
          >
            {(i === index || i === prev) && (
              <img
                src={s.src}
                alt={s.alt}
                width="900"
                height="1200"
                style={s.position ? { objectPosition: s.position } : undefined}
                loading="eager"
                fetchpriority={i === 0 ? 'high' : 'auto'}
                decoding="async"
              />
            )}
            {s.label && (
              <Link to={s.to} className="slide__tag" tabIndex={i === index ? 0 : -1}>
                {Icon && <Icon size={18} aria-hidden="true" />} {s.label}
              </Link>
            )}
          </div>
        )
      })}

      <div className="slideshow__controls">
        <button
          type="button"
          className="slideshow__pause"
          onClick={() => setUserPaused((p) => !p)}
          aria-label={userPaused ? 'Play slideshow' : 'Pause slideshow'}
        >
          {userPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        </button>
        <div className="slideshow__dots">
          {slides.map((s, i) => (
            <button
              type="button"
              key={s.src}
              className={`slideshow__dot${i === index ? ' is-active' : ''}`}
              onClick={() => go(i)}
              aria-label={`Show slide ${i + 1}`}
              aria-current={i === index ? 'true' : undefined}
            />
          ))}
        </div>
      </div>
      <div className="sr-only" aria-live={playing ? 'off' : 'polite'}>{slides[index].alt}</div>
    </div>
  )
}
