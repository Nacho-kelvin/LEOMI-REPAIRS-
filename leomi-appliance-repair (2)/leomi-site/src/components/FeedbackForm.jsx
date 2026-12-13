import { useState } from 'react'
import { CheckCircle2, Loader2, MapPin, MessageCircle, MessageSquareText, Send, User } from 'lucide-react'
import Button from './Button'
import { SITE, whatsappLink } from '../config/site'

const EMPTY = { name: '', place: '', quote: '', consent: false, website: '' }

// Escapes a value so it can be pasted safely between single quotes in src/config/site.js
const js = (v) => v.trim().replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\s*\n+\s*/g, ' ')

/**
 * Customer feedback form. No database involved:
 *  - with VITE_FORMSPREE_ENDPOINT set, feedback is emailed to the owner, with a ready-to-paste line;
 *  - without it, the feedback is sent as a pre-filled WhatsApp message.
 * Nothing is ever published automatically: the owner approves and adds it to TESTIMONIALS.
 */
export default function FeedbackForm() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | whatsapp | error

  const onChange = (e) => {
    const { name, value, type, checked } = e.target
    setValues((v) => ({ ...v, [name]: type === 'checkbox' ? checked : value }))
  }

  const validate = () => {
    const e = {}
    if (values.name.trim().length < 2) e.name = 'Please tell us your name.'
    if (values.place.trim().length < 2) e.place = 'Tell us your area, for example Ruiru.'
    if (values.quote.trim().length < 15) e.quote = 'Please write at least a sentence about your experience.'
    if (!values.consent) e.consent = 'Please tick the box so we know we may quote you.'
    return e
  }

  const waMessage = () =>
    `Hello Leomi, I would like to share feedback about my appliance repair.\n\nName: ${values.name.trim()}\nArea: ${values.place.trim()}\n\n"${values.quote.trim()}"\n\nYou may show this on your website.`

  const onSubmit = async (e) => {
    e.preventDefault()
    if (values.website) return setStatus('success') // honeypot: silently ignore bots
    const found = validate()
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) return e.currentTarget.querySelector(`[name="${first}"]`)?.focus()

    if (!SITE.formEndpoint) {
      window.open(whatsappLink(waMessage()), '_blank', 'noopener,noreferrer')
      return setStatus('whatsapp')
    }

    setStatus('submitting')
    try {
      const body = new FormData()
      body.append('name', values.name.trim())
      body.append('area', values.place.trim())
      body.append('feedback', values.quote.trim())
      body.append('permission_to_publish', 'Yes, the customer ticked the consent box')
      // Copy this line into TESTIMONIALS in src/config/site.js to publish it (after you approve it).
      body.append('paste_into_site', `{ quote: '${js(values.quote)}', name: '${js(values.name)}', place: '${js(values.place)}' },`)
      body.append('_subject', `New customer review to approve: ${values.name.trim()}`)
      const res = await fetch(SITE.formEndpoint, { method: 'POST', body, headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error('failed')
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success' || status === 'whatsapp') {
    const wa = status === 'whatsapp'
    return (
      <div className="form-result form-result--success" role="status">
        {wa ? <MessageCircle size={44} strokeWidth={1.8} aria-hidden="true" /> : <CheckCircle2 size={44} strokeWidth={1.8} aria-hidden="true" />}
        <h3>{wa ? 'Almost done. Send it on WhatsApp.' : `Thank you, ${values.name.trim().split(' ')[0] || 'friend'}.`}</h3>
        <p>
          {wa
            ? 'We opened WhatsApp with your feedback filled in. Press send in the chat to complete it.'
            : 'Your feedback has been sent to us.'}{' '}
          We only publish reviews after checking with you, and never change your words.
        </p>
        <div className="form-result__actions">
          {wa && <Button href={whatsappLink(waMessage())} external icon={MessageCircle}>Open WhatsApp again</Button>}
          <Button variant="outline" onClick={() => { setValues(EMPTY); setStatus('idle') }}>Send more feedback</Button>
        </div>
      </div>
    )
  }

  const err = (k) => errors[k]
  return (
    <form className="contact-form feedback-form" onSubmit={onSubmit} noValidate aria-label="Customer feedback form">
      <div className="form-grid">
        <div className={`field${err('name') ? ' field--error' : ''}`}>
          <label htmlFor="fb-name"><User size={16} aria-hidden="true" />Your name</label>
          <input id="fb-name" name="name" type="text" autoComplete="given-name" value={values.name} onChange={onChange} aria-invalid={!!err('name')} aria-describedby={err('name') ? 'fb-name-err' : undefined} />
          {err('name') && <p className="field__error" id="fb-name-err">{err('name')}</p>}
        </div>
        <div className={`field${err('place') ? ' field--error' : ''}`}>
          <label htmlFor="fb-place"><MapPin size={16} aria-hidden="true" />Your area</label>
          <input id="fb-place" name="place" type="text" autoComplete="address-level2" placeholder="e.g. Ruiru" value={values.place} onChange={onChange} aria-invalid={!!err('place')} aria-describedby={err('place') ? 'fb-place-err' : undefined} />
          {err('place') && <p className="field__error" id="fb-place-err">{err('place')}</p>}
        </div>
      </div>
      <div className={`field${err('quote') ? ' field--error' : ''}`}>
        <label htmlFor="fb-quote"><MessageSquareText size={16} aria-hidden="true" />Your experience</label>
        <textarea id="fb-quote" name="quote" rows={4} placeholder="Which appliance did we repair, and how did it go?" value={values.quote} onChange={onChange} aria-invalid={!!err('quote')} aria-describedby={err('quote') ? 'fb-quote-err' : undefined} />
        {err('quote') && <p className="field__error" id="fb-quote-err">{err('quote')}</p>}
      </div>
      <div className={`field field--check${err('consent') ? ' field--error' : ''}`}>
        <label className="check" htmlFor="fb-consent">
          <input id="fb-consent" name="consent" type="checkbox" checked={values.consent} onChange={onChange} aria-invalid={!!err('consent')} aria-describedby={err('consent') ? 'fb-consent-err' : undefined} />
          <span>I am happy for Leomi Appliances Solutions to show my first name, area and comment on the website.</span>
        </label>
        {err('consent') && <p className="field__error" id="fb-consent-err">{err('consent')}</p>}
      </div>
      <div className="hp" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange} /></label></div>
      {status === 'error' && (
        <p className="field__error" role="alert">We could not send that just now. Please try again, or send it on WhatsApp instead.</p>
      )}
      <Button type="submit" size="lg" disabled={status === 'submitting'} icon={status === 'submitting' ? Loader2 : Send} full>
        {status === 'submitting' ? 'Sending…' : 'Send My Feedback'}
      </Button>
      <p className="field__hint">
        {SITE.formEndpoint ? 'Your feedback goes straight to us. Nothing is published without checking with you.' : 'Pressing send opens WhatsApp with your feedback filled in. Nothing is published without checking with you.'}
      </p>
    </form>
  )
}
