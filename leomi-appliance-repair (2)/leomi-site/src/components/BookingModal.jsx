import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { AlertCircle, ArrowLeft, CalendarCheck, Check, ChevronLeft, ChevronRight, Clock, Loader2, MapPin, MessageCircle, Phone, Send, User, Wrench, X } from 'lucide-react'
import Button from './Button'
import { SITE, whatsappLink } from '../config/site'
import { APPLIANCE_OPTIONS } from '../data/services'
import {
  BUSINESS_HOURS, DAY_NAMES, MONTH_NAMES, formatDateLong, formatTime, lastBookableDate, monthGrid,
  nowInBusinessTz, parseDateStr, slotsFor, validateBooking, weekday,
} from '../config/booking'

const PHONE_RE = /^(?:\+?254|0)(?:7|1)\d{8}$/
const EMPTY = { name: '', phone: '', appliance: '', location: '', message: '', website: '' }
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function validateDetails(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!PHONE_RE.test(v.phone.replace(/[\s-]/g, ''))) e.phone = 'Enter a valid Kenyan phone number, for example 0712 345 678.'
  if (!v.appliance) e.appliance = 'Please choose the appliance that needs repair.'
  if (v.location.trim().length < 2) e.location = 'Tell us the area or estate where the repair is needed.'
  return e
}

export default function BookingModal({ service = '', onClose }) {
  const reduce = useReducedMotion()
  const dialogRef = useRef(null)
  const [now, setNow] = useState(() => nowInBusinessTz())
  const [step, setStep] = useState('when') // when | details | success | whatsapp
  const [view, setView] = useState(() => { const n = nowInBusinessTz(); const { y, m } = parseDateStr(n.date); return { y, m } })
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [values, setValues] = useState({ ...EMPTY, appliance: APPLIANCE_OPTIONS.some((o) => o.value === service) ? service : '' })
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | error
  const [notice, setNotice] = useState('')
  const [done, setDone] = useState(null) // snapshot shown on the result screens

  // Focus handling, Escape to close, scroll lock and focus return.
  useEffect(() => {
    const previous = document.activeElement
    const html = document.documentElement
    const prevOverflow = html.style.overflow
    html.style.overflow = 'hidden'
    dialogRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); return }
      if (e.key !== 'Tab' || !dialogRef.current) return
      const items = [...dialogRef.current.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null)
      if (!items.length) return
      const first = items[0]; const last = items[items.length - 1]
      if (e.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      html.style.overflow = prevOverflow
      previous?.focus?.()
    }
  }, [onClose])

  const maxDate = lastBookableDate(now)
  const minMonth = parseDateStr(now.date)
  const maxMonth = parseDateStr(maxDate)
  const atMin = view.y === minMonth.y && view.m === minMonth.m
  const atMax = view.y === maxMonth.y && view.m === maxMonth.m
  const grid = useMemo(() => monthGrid(view.y, view.m), [view])
  const daySlots = useMemo(() => (date ? slotsFor(date, now) : []), [date, now])
  const dayOpen = (d) => d >= now.date && d <= maxDate && slotsFor(d, now).some((s) => s.available)

  const moveMonth = (delta) => setView(({ y, m }) => { const t = m + delta; return { y: y + Math.floor(t / 12), m: ((t % 12) + 12) % 12 } })
  const pickDate = (d) => { setDate(d); setNotice(''); if (time && !slotsFor(d, now).find((s) => s.time === time)?.available) setTime('') }

  const errors = validateDetails(values)
  const showError = (f) => (touched[f] ? errors[f] : undefined)
  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }))
  const onBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }))
  const applianceLabel = APPLIANCE_OPTIONS.find((o) => o.value === values.appliance)?.label || ''

  const message = () => [
    'Hello Leomi, I would like to book an appointment.', '',
    applianceLabel ? `Appliance: ${applianceLabel}` : null,
    `Date: ${formatDateLong(date)}`, `Time: ${formatTime(time)}`,
    `Name: ${values.name.trim()}`, `Phone: ${values.phone.trim()}`, `Location: ${values.location.trim()}`,
    values.message.trim() ? `Problem: ${values.message.trim()}` : null,
  ].filter((l) => typeof l === 'string').join('\n')

  const continueToDetails = () => {
    const fresh = nowInBusinessTz()
    setNow(fresh)
    const problem = validateBooking(date, time, fresh)
    if (problem) { setNotice(problem); return }
    setNotice(''); setStep('details')
  }

  const submit = async (e) => {
    e.preventDefault()
    if (values.website) return // honeypot
    setTouched({ name: true, phone: true, appliance: true, location: true })
    const firstKey = Object.keys(validateDetails(values))[0]
    if (firstKey) { dialogRef.current?.querySelector(`[name="${firstKey}"]`)?.focus(); return }

    // Re-check the slot against the real current time before anything is sent.
    const fresh = nowInBusinessTz()
    setNow(fresh)
    const problem = validateBooking(date, time, fresh)
    if (problem) { setNotice(problem); setTime(''); setStep('when'); return }

    const snapshot = { name: values.name.trim().split(' ')[0], phone: values.phone.trim(), service: applianceLabel, dateLabel: formatDateLong(date), timeLabel: formatTime(time), wa: whatsappLink(message()) }

    // No form endpoint configured: nothing can be saved, so hand the details to WhatsApp instead and say so.
    if (!SITE.formEndpoint) {
      window.open(snapshot.wa, '_blank', 'noopener,noreferrer')
      setDone(snapshot); setStep('whatsapp'); return
    }

    setStatus('submitting'); setNotice('')
    try {
      const body = new FormData()
      body.append('name', values.name.trim())
      body.append('phone', values.phone.trim())
      body.append('appliance', applianceLabel)
      body.append('requested_date', snapshot.dateLabel)
      body.append('requested_time', snapshot.timeLabel)
      body.append('location', values.location.trim())
      body.append('message', values.message.trim() || '(none given)')
      body.append('status', 'Appointment REQUEST. Please confirm by phone or WhatsApp.')
      body.append('_subject', `New booking request: ${values.name.trim()} · ${snapshot.dateLabel}, ${snapshot.timeLabel}`)
      const res = await fetch(SITE.formEndpoint, { method: 'POST', body, headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error('Request failed')
      setDone(snapshot); setStep('success'); setStatus('idle')
    } catch {
      setNotice('We could not send your request just now. Please try again, or send it to us on WhatsApp instead.')
      setStatus('error')
    }
  }

  const field = (name, label, Icon, props = {}) => {
    const err = showError(name)
    return (
      <div className={`field${err ? ' field--error' : ''}`}>
        <label htmlFor={`bk-${name}`}><Icon size={16} aria-hidden="true" />{label}</label>
        <input id={`bk-${name}`} name={name} value={values[name]} onChange={onChange} onBlur={onBlur} aria-invalid={err ? 'true' : 'false'} aria-describedby={err ? `bk-${name}-err` : undefined} {...props} />
        {err && <p className="field__error" id={`bk-${name}-err`}><AlertCircle size={16} aria-hidden="true" /> {err}</p>}
      </div>
    )
  }

  const hoursToday = BUSINESS_HOURS[weekday(now.date)]
  const hoursLine = `Open every day, ${formatTime(hoursToday.open)} to ${formatTime(hoursToday.close)} (Nairobi time)`
  const stepNo = step === 'when' ? 1 : 2

  return (
    <div className="bk-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <motion.div
        ref={dialogRef}
        className="bk-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bk-title"
        tabIndex={-1}
        initial={reduce ? false : { opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <button type="button" className="bk-close" onClick={onClose} aria-label="Close booking"><X size={20} aria-hidden="true" /></button>

        {(step === 'when' || step === 'details') && (
          <>
            <header className="bk-head">
              <p className="bk-eyebrow"><CalendarCheck size={16} aria-hidden="true" /> Step {stepNo} of 2</p>
              <h2 id="bk-title">{step === 'when' ? 'Choose a date and time' : 'Your details'}</h2>
              <p className="bk-hours"><Clock size={15} aria-hidden="true" /> {hoursLine}</p>
            </header>

            {step === 'when' && (
              <div className="bk-body">
                <div className="bk-month">
                  <button type="button" onClick={() => moveMonth(-1)} disabled={atMin} aria-label="Previous month"><ChevronLeft size={18} aria-hidden="true" /></button>
                  <strong aria-live="polite">{MONTH_NAMES[view.m]} {view.y}</strong>
                  <button type="button" onClick={() => moveMonth(1)} disabled={atMax} aria-label="Next month"><ChevronRight size={18} aria-hidden="true" /></button>
                </div>
                <div className="bk-grid" role="group" aria-label={`Dates in ${MONTH_NAMES[view.m]} ${view.y}`}>
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => <span key={d} className="bk-grid__dow" aria-hidden="true">{d}</span>)}
                  {Array.from({ length: grid.blanks }, (_, i) => <span key={`b${i}`} />)}
                  {grid.days.map((d) => {
                    const open = dayOpen(d)
                    return (
                      <button
                        key={d}
                        type="button"
                        className={`bk-day${d === date ? ' is-selected' : ''}${d === now.date ? ' is-today' : ''}`}
                        disabled={!open}
                        aria-pressed={d === date}
                        aria-label={`${formatDateLong(d)}${d === now.date ? ', today' : ''}${open ? '' : ', unavailable'}`}
                        onClick={() => pickDate(d)}
                      >
                        {parseDateStr(d).d}
                      </button>
                    )
                  })}
                </div>

                <AnimatePresence initial={false}>
                  {date && (
                    <motion.div key={date} className="bk-times" initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
                      <h3>{formatDateLong(date)}: pick a time</h3>
                      <div className="bk-slots" role="group" aria-label="Available times">
                        {daySlots.map((s) => (
                          <button key={s.time} type="button" className={`bk-slot${s.time === time ? ' is-selected' : ''}`} disabled={!s.available} aria-pressed={s.time === time} onClick={() => { setTime(s.time); setNotice('') }}>
                            {s.label}
                          </button>
                        ))}
                      </div>
                      <p className="bk-note">Each visit window is one hour. The last window starts at {daySlots.length ? daySlots[daySlots.length - 1].label : '9:00 PM'}.</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {notice && <div className="form-alert" role="alert"><AlertCircle size={20} aria-hidden="true" /><div><p>{notice}</p></div></div>}

                <div className="bk-actions">
                  <Button variant="secondary" size="lg" full disabled={!date || !time} onClick={continueToDetails}>
                    {date && time ? `Continue: ${formatTime(time)}` : 'Choose a date and time'}
                  </Button>
                </div>
              </div>
            )}

            {step === 'details' && (
              <form className="bk-body" onSubmit={submit} noValidate aria-label="Booking details">
                <div className="bk-summary">
                  <span><CalendarCheck size={18} aria-hidden="true" /> {formatDateLong(date)} at {formatTime(time)}</span>
                  <button type="button" onClick={() => setStep('when')}><ArrowLeft size={15} aria-hidden="true" /> Change</button>
                </div>
                <div className="form-grid">
                  {field('name', 'Full name', User, { type: 'text', autoComplete: 'name', placeholder: 'e.g. Jane Wanjiru' })}
                  {field('phone', 'Phone number', Phone, { type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: '0712 345 678' })}
                  <div className={`field${showError('appliance') ? ' field--error' : ''}`}>
                    <label htmlFor="bk-appliance"><Wrench size={16} aria-hidden="true" />Appliance type</label>
                    <select id="bk-appliance" name="appliance" value={values.appliance} onChange={onChange} onBlur={onBlur} aria-invalid={showError('appliance') ? 'true' : 'false'}>
                      <option value="">Select an appliance</option>
                      {APPLIANCE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                    {showError('appliance') && <p className="field__error"><AlertCircle size={16} aria-hidden="true" /> {errors.appliance}</p>}
                  </div>
                  {field('location', 'Repair location', MapPin, { type: 'text', autoComplete: 'address-level2', placeholder: 'e.g. Ruiru, Kimbo' })}
                </div>
                <div className="field">
                  <label htmlFor="bk-message">Describe the problem (optional)</label>
                  <textarea id="bk-message" name="message" rows={3} value={values.message} onChange={onChange} placeholder="Brand, what the appliance is doing, and when it started" />
                </div>
                <div className="hp" aria-hidden="true"><label htmlFor="bk-website">Website</label><input id="bk-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange} /></div>

                {notice && (
                  <div className="form-alert" role="alert">
                    <AlertCircle size={20} aria-hidden="true" />
                    <div><p>{notice}</p><a href={whatsappLink(message())} target="_blank" rel="noopener noreferrer">Send on WhatsApp instead</a></div>
                  </div>
                )}
                <div className="bk-actions">
                  <Button type="submit" size="lg" full disabled={status === 'submitting'} icon={status === 'submitting' ? Loader2 : Send}>
                    {status === 'submitting' ? 'Sending…' : 'Send Appointment Request'}
                  </Button>
                  <p className="form-actions__note">
                    {SITE.formEndpoint
                      ? 'Your time is a request until we confirm it with you by phone or WhatsApp.'
                      : 'Pressing send opens WhatsApp with your appointment details filled in. Send the message there to complete your request.'}
                  </p>
                </div>
              </form>
            )}
          </>
        )}

        {step === 'success' && done && (
          <div className="bk-result" role="status">
            <svg className="bk-result__ring" viewBox="0 0 80 80" aria-hidden="true">
              <motion.circle cx="40" cy="40" r="34" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, ease: 'easeOut' }} />
              <motion.path d="M26 41l10 10 19-21" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={reduce ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45, delay: 0.6, ease: 'easeOut' }} />
            </svg>
            <motion.h2 id="bk-title" initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.4 }}>Request Received</motion.h2>
            <motion.div className="bk-result__card" initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65, duration: 0.4 }}>
              <strong>{done.service}</strong>
              <span>{done.dateLabel}</span>
              <span>{done.timeLabel}</span>
            </motion.div>
            <p>Thank you{done.name ? `, ${done.name}` : ''}. We will confirm this time with you on {done.phone}. It is a request until we do. For anything urgent, call or WhatsApp {SITE.phoneDisplay}.</p>
            <div className="form-result__actions">
              <Button variant="secondary" onClick={onClose}>Done</Button>
              <Button href={done.wa} external icon={MessageCircle} variant="outline">Follow up on WhatsApp</Button>
            </div>
          </div>
        )}

        {step === 'whatsapp' && done && (
          <div className="bk-result" role="status">
            <MessageCircle size={56} strokeWidth={1.6} aria-hidden="true" className="bk-result__wa" />
            <h2 id="bk-title">Almost done. Send it on WhatsApp.</h2>
            <div className="bk-result__card">
              <strong>{done.service}</strong>
              <span>{done.dateLabel}</span>
              <span>{done.timeLabel}</span>
            </div>
            <p>We opened WhatsApp with your appointment details filled in. Your request is not with us until you press send in the chat. We will then confirm the time with you.</p>
            <div className="form-result__actions">
              <Button href={done.wa} external icon={MessageCircle}>Open WhatsApp again</Button>
              <Button variant="outline" onClick={() => { setStep('details') }}>Edit my details</Button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}
