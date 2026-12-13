import { useEffect, useRef, useState } from 'react'
import { CalendarDays, Map, MapPin, Wrench, Users, Award, ThumbsUp } from 'lucide-react'
import { STATS } from '../data/stats'

const ICONS = { Wrench, Map, MapPin, CalendarDays, Users, Award, ThumbsUp }
const DURATION = 1700

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Counts from 0 to `end` once, the first time the element is mostly visible. */
function useCountUp(end) {
  const ref = useRef(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      setValue(end)
      return undefined
    }
    let raf
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect() // animate once only
        const t0 = performance.now()
        const tick = (now) => {
          const p = Math.min(1, (now - t0) / DURATION)
          setValue(Math.round(end * (1 - (1 - p) ** 3))) // ease-out cubic
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [end])

  return [ref, value]
}

function Stat({ stat }) {
  const Icon = ICONS[stat.icon] || Wrench
  const [ref, value] = useCountUp(stat.value)
  const suffix = stat.suffix || ''
  return (
    <li className="stat">
      <span className="stat__icon"><Icon size={24} strokeWidth={1.8} aria-hidden="true" /></span>
      <p className="stat__number" ref={ref}>
        {/* screen readers get the final figure immediately; the animated digits are decorative */}
        <span className="sr-only">{stat.value}{suffix}</span>
        <span aria-hidden="true">{value}{suffix}</span>
      </p>
      <p className="stat__label">{stat.label}</p>
    </li>
  )
}

/** Only stats with a real numeric value are rendered; null placeholders stay hidden. */
export default function StatsCounter() {
  const shown = STATS.filter((s) => typeof s.value === 'number')
  if (!shown.length) return null
  return <ul className="stats">{shown.map((s) => <Stat key={s.id} stat={s} />)}</ul>
}
