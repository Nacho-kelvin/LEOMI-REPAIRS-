import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'
import { addDays, formatDateShort, monthGrid, MONTH_NAMES, nowInBusinessTz, parseDateStr } from '../config/booking'

// Short labels for the service chips shown on the calendar.
const DEMO_SERVICES = ['Fridge', 'Washer', 'Air conditioner', 'Microwave']
const DEMO_OFFSETS = [3, 6, 9, 12] // days ahead, so every weekday (Sunday included) appears in the loop

/**
 * Decorative, animated preview of the booking flow: a floating calendar picks a date and a
 * service, shows a loading ring, then a "Request received" overlay. It is an illustration only
 * (hidden from assistive tech, with a visible caption) and never sends or stores anything.
 */
export default function BookingCalendar() {
  const reduce = useReducedMotion()
  const rootRef = useRef(null)
  const inView = useInView(rootRef, { amount: 0.35 })
  const [now] = useState(() => nowInBusinessTz())
  const [round, setRound] = useState(0)
  const [phase, setPhase] = useState('browse') // browse | pick | loading | done

  const demoDate = addDays(now.date, DEMO_OFFSETS[round % DEMO_OFFSETS.length])
  const service = DEMO_SERVICES[round % DEMO_SERVICES.length]
  const { y, m, d } = parseDateStr(demoDate)
  const grid = useMemo(() => monthGrid(y, m), [y, m])

  // Drive the loop only while the calendar is on screen, and not at all for reduced motion.
  useEffect(() => {
    if (reduce || !inView) return undefined
    const steps = { browse: ['pick', 1300], pick: ['loading', 1500], loading: ['done', 1700], done: ['browse', 3400] }
    const [next, ms] = steps[phase]
    const t = setTimeout(() => {
      if (phase === 'done') setRound((r) => r + 1)
      setPhase(next)
    }, ms)
    return () => clearTimeout(t)
  }, [phase, inView, reduce])

  const selected = reduce || phase !== 'browse'
  const overlay = !reduce && (phase === 'loading' || phase === 'done')

  return (
    <div className="bk-cal" ref={rootRef}>
      <motion.div
        className="bk-cal__float"
        aria-hidden="true"
        animate={reduce ? undefined : { y: [0, -12, 0], rotate: [-1.6, -0.4, -1.6] }}
        transition={reduce ? undefined : { duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        style={reduce ? { rotate: -1 } : undefined}
      >
        <span className="bk-cal__plate" />
        <span className="bk-cal__pin bk-cal__pin--l" />
        <span className="bk-cal__pin bk-cal__pin--r" />
        <div className="bk-cal__card">
          <div className="bk-cal__head">
            <div>
              <strong>{MONTH_NAMES[m]} {y}</strong>
              <small>Leomi Appliances · {formatDateShort(demoDate)}</small>
            </div>
            <span className="bk-cal__chip">Open daily</span>
          </div>
          <div className="bk-cal__dows">{['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((x) => <span key={x}>{x}</span>)}</div>
          <div className="bk-cal__days">
            {Array.from({ length: grid.blanks }, (_, i) => <span key={`b${i}`} />)}
            {grid.days.map((ds, i) => {
              const dayNum = i + 1
              const past = ds < now.date
              const isSel = selected && dayNum === d
              return (
                <motion.span
                  key={ds}
                  className={`bk-cal__day${past ? ' is-past' : ''}${isSel ? ' is-sel' : ''}`}
                  animate={isSel && !reduce ? { scale: [1, 1.18, 1] } : { scale: 1 }}
                  transition={{ duration: 0.45 }}
                >
                  {dayNum}
                </motion.span>
              )
            })}
          </div>
          <div className="bk-cal__services">
            {DEMO_SERVICES.map((s) => <span key={s} className={selected && s === service ? 'is-sel' : ''}>{s}</span>)}
          </div>

          <AnimatePresence>
            {overlay && (
              <motion.div className="bk-cal__overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                <svg className={`bk-cal__ring${phase === 'loading' ? ' is-spinning' : ''}`} viewBox="0 0 80 80">
                  <circle cx="40" cy="40" r="33" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="5" />
                  {phase === 'loading'
                    ? <circle cx="40" cy="40" r="33" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeDasharray="52 156" />
                    : <motion.circle cx="40" cy="40" r="33" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" initial={{ pathLength: 0.25 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5 }} />}
                  {phase === 'done' && <motion.path d="M27 41l9 9 18-20" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.25 }} />}
                </svg>
                <AnimatePresence mode="wait">
                  {phase === 'done' ? (
                    <motion.div key="done" className="bk-cal__msg" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                      <h3>Request Received</h3>
                      <p>{service} · {formatDateShort(demoDate)}</p>
                      <small>We confirm by phone or WhatsApp</small>
                    </motion.div>
                  ) : (
                    <motion.div key="load" className="bk-cal__msg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <p className="bk-cal__sending">Sending request…</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
      <p className="bk-cal__caption"><Check size={14} aria-hidden="true" /> Preview of how booking works. Nothing is sent until you submit your own request.</p>
    </div>
  )
}
