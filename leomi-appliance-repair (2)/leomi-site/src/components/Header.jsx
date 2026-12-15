import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X, CalendarCheck, Phone, House, Wrench, Info, Mail, ArrowUpRight, Clock, MapPin } from 'lucide-react'
import Logo from './Logo'
import emblem from '../assets/images/leomi-emblem-480.webp'
import Button from './Button'
import WhatsAppButton from './WhatsAppButton'
import { useBooking } from './BookingProvider'
import { MORE_LINKS, NAV_LINKS, SITE, telLink } from '../config/site'

const NAV_META = {
  '/': { icon: House, desc: 'Start here' },
  '/services': { icon: Wrench, desc: 'Fridges, washers, AC, microwaves, ovens' },
  '/about': { icon: Info, desc: 'Who we are and how we work' },
  '/contact': { icon: Mail, desc: 'Book a repair or ask a question' },
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

export default function Header() {
  const [open, setOpen] = useState(false)
  const { openBooking } = useBooking()
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const toggleRef = useRef(null)
  const panelRef = useRef(null)

  // Subtle scroll effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close on navigation
  useEffect(() => setOpen(false), [pathname])

  // Close on resize to desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1040px)')
    const onChange = (e) => e.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Escape to close, focus trap, scroll lock
  useEffect(() => {
    if (!open) return undefined
    const panel = panelRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusables = () => Array.from(panel?.querySelectorAll(FOCUSABLE) || [])
    focusables()[0]?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
        return
      }
      if (e.key !== 'Tab') return
      const items = focusables()
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container header__inner">
        <Logo />

        <nav className="nav" aria-label="Main navigation">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className="nav__link">
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="header__actions">
          <a className="header__phone" href={telLink} aria-label={`Call ${SITE.phoneDisplay}`}>
            <Phone size={18} aria-hidden="true" /> {SITE.phoneDisplay}
          </a>
          <Button size="sm" className="header__cta" onClick={() => openBooking()}>
            <span className="cta-long">Book an Appointment</span>
            <span className="cta-short">Book</span>
          </Button>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className={`burger${open ? ' is-open' : ''}`} aria-hidden="true"><i /><i /><i /></span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              id="mobile-menu"
              ref={panelRef}
              className="mobile-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Main menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="mobile-panel__orbit" aria-hidden="true" />
              <div className="mobile-panel__top">
                <Link to="/" className="mobile-panel__brand" onClick={() => setOpen(false)} aria-label="LEOMI Appliances home">
                  <img className="mobile-panel__logo" src={emblem} alt="LEOMI Appliances" width="480" height="369" />
                </Link>
                <button type="button" className="menu-toggle menu-toggle--panel" aria-label="Close menu" onClick={() => { setOpen(false); toggleRef.current?.focus() }}>
                  <X size={22} aria-hidden="true" />
                </button>
              </div>
              <p className="mobile-panel__eyebrow">Menu</p>
              <nav aria-label="Mobile navigation" className="mobile-nav">
                {NAV_LINKS.map((l, i) => {
                  const meta = NAV_META[l.to] || {}
                  const Icon = meta.icon
                  return (
                    <motion.div
                      key={l.to}
                      initial={{ opacity: 0, x: 28 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <NavLink to={l.to} end={l.end} className="mobile-nav__link" onClick={() => setOpen(false)}>
                        <span className="mobile-nav__icon">{Icon && <Icon size={20} strokeWidth={1.9} aria-hidden="true" />}</span>
                        <span className="mobile-nav__text">
                          <span className="mobile-nav__label">{l.label}</span>
                          {meta.desc && <span className="mobile-nav__desc">{meta.desc}</span>}
                        </span>
                        <ArrowUpRight size={18} className="mobile-nav__arrow" aria-hidden="true" />
                      </NavLink>
                    </motion.div>
                  )
                })}
              </nav>
              <motion.div className="mobile-panel__more" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.4 }}>
                {MORE_LINKS.map((l) => (
                  <NavLink key={l.to} to={l.to} className="mobile-panel__chip" onClick={() => setOpen(false)}>{l.label}</NavLink>
                ))}
              </motion.div>
              <motion.div className="mobile-panel__actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.45 }}>
                <Button size="lg" full icon={CalendarCheck} onClick={() => { setOpen(false); openBooking() }}>Book an Appointment</Button>
                <WhatsAppButton size="lg" full>Chat on WhatsApp</WhatsAppButton>
                <a className="mobile-panel__phone" href={telLink}>
                  <Phone size={18} aria-hidden="true" /> {SITE.phoneDisplay}
                </a>
                <ul className="mobile-panel__info">
                  <li><Clock size={15} aria-hidden="true" /> {SITE.hours[0].days}: {SITE.hours[0].time}</li>
                  <li><MapPin size={15} aria-hidden="true" /> Serving {SITE.coverage}</li>
                </ul>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
