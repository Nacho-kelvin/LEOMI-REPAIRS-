import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Lightbulb } from 'lucide-react'
import Button from './Button'
import WhatsAppButton, { bookingMessage } from './WhatsAppButton'
import { getIcon } from './icons'
import { SERVICES } from '../data/services'

/** Tabbed "common faults we fix": one tab per appliance, list fades in item by item. */
export default function FaultTabs() {
  const [active, setActive] = useState(0)
  const tabsRef = useRef([])
  const service = SERVICES[active]

  const onKey = (e) => {
    let next = active
    if (e.key === 'ArrowRight') next = (active + 1) % SERVICES.length
    else if (e.key === 'ArrowLeft') next = (active - 1 + SERVICES.length) % SERVICES.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = SERVICES.length - 1
    else return
    e.preventDefault()
    setActive(next)
    tabsRef.current[next]?.focus()
  }

  return (
    <div className="faults">
      <div className="faults__tabs" role="tablist" aria-label="Appliance" onKeyDown={onKey}>
        {SERVICES.map((s, i) => {
          const Icon = getIcon(s.icon)
          return (
            <button
              key={s.slug}
              ref={(el) => (tabsRef.current[i] = el)}
              type="button"
              role="tab"
              id={`fault-tab-${s.slug}`}
              aria-selected={i === active}
              aria-controls="fault-panel"
              tabIndex={i === active ? 0 : -1}
              className={`faults__tab${i === active ? ' is-active' : ''}`}
              onClick={() => setActive(i)}
            >
              <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
              <span>{s.short}</span>
            </button>
          )
        })}
      </div>

      <div className="faults__panel" role="tabpanel" id="fault-panel" aria-labelledby={`fault-tab-${service.slug}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={service.slug}
            className="faults__grid"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <h3 className="faults__title">{service.name}: what we fix</h3>
              <ul className="faults__list">
                {service.problems.map((p, i) => (
                  <motion.li key={p} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 + i * 0.045, duration: 0.3 }}>
                    <CheckCircle2 size={18} aria-hidden="true" /> {p}
                  </motion.li>
                ))}
              </ul>
              <div className="faults__actions">
                <Button to={service.path} variant="secondary" iconRight={ArrowRight}>See {service.short.toLowerCase()} repair</Button>
                <WhatsAppButton message={bookingMessage(service.whatsappLabel)}>Ask on WhatsApp</WhatsAppButton>
              </div>
            </div>
            <aside className="faults__tip">
              <span className="faults__tip-icon"><Lightbulb size={22} aria-hidden="true" /></span>
              <h4>While you wait for a technician</h4>
              <p>{service.tips}</p>
              <Link to="/faqs" className="faults__tip-link">More answers in our FAQs <ArrowRight size={16} aria-hidden="true" /></Link>
            </aside>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
