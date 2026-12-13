import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AlertCircle, CheckCircle2, Loader2, MapPin, MessageCircle, MessageSquareText, Paperclip, Phone, Send, User, Wrench, X } from 'lucide-react'
import Button from './Button'
import { SITE, whatsappLink } from '../config/site'
import { APPLIANCE_OPTIONS } from '../data/services'

const MAX_FILE_MB = 5
const EMPTY = { name: '', phone: '', appliance: '', location: '', message: '', website: '' }

const PHONE_RE = /^(?:\+?254|0)(?:7|1)\d{8}$/

function validate(values, file) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!PHONE_RE.test(values.phone.replace(/[\s-]/g, ''))) errors.phone = 'Enter a valid Kenyan phone number, for example 0712 345 678.'
  if (!values.appliance) errors.appliance = 'Please choose the appliance that needs repair.'
  if (values.location.trim().length < 2) errors.location = 'Tell us the area or estate where the repair is needed.'
  if (values.message.trim().length < 10) errors.message = 'Please describe the problem in a few words (at least 10 characters).'
  if (file) {
    if (!file.type.startsWith('image/')) errors.file = 'Please attach an image file (JPG, PNG or WebP).'
    else if (file.size > MAX_FILE_MB * 1024 * 1024) errors.file = `The image is larger than ${MAX_FILE_MB} MB. Please choose a smaller one.`
  }
  return errors
}

function buildMessage(values) {
  const applianceLabel = APPLIANCE_OPTIONS.find((o) => o.value === values.appliance)?.label
  const lines = ['Hello Leomi, I would like to request a repair.', '']
  if (applianceLabel) lines.push(`Appliance: ${applianceLabel}`)
  if (values.name.trim()) lines.push(`Name: ${values.name.trim()}`)
  if (values.phone.trim()) lines.push(`Phone: ${values.phone.trim()}`)
  if (values.location.trim()) lines.push(`Location: ${values.location.trim()}`)
  if (values.message.trim()) lines.push(`Problem: ${values.message.trim()}`)
  return lines.join('\n')
}

export default function ContactForm() {
  const [params] = useSearchParams()
  const initialAppliance = useMemo(() => {
    const q = params.get('service')
    return APPLIANCE_OPTIONS.some((o) => o.value === q) ? q : ''
  }, [params])

  const [values, setValues] = useState({ ...EMPTY, appliance: initialAppliance })
  const [file, setFile] = useState(null)
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | whatsapp | error
  const [errorText, setErrorText] = useState('')
  const [preview, setPreview] = useState('')
  const formRef = useRef(null)
  const fileRef = useRef(null)

  // Keep the dropdown in sync when arriving from a service page link
  useEffect(() => {
    if (initialAppliance) setValues((v) => ({ ...v, appliance: initialAppliance }))
  }, [initialAppliance])

  useEffect(() => {
    if (!file) { setPreview(''); return undefined }
    const url = URL.createObjectURL(file)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  const errors = validate(values, file)
  const showError = (field) => (touched[field] ? errors[field] : undefined)

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }))
  const onBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }))

  const onFile = (e) => {
    const f = e.target.files?.[0] || null
    setFile(f)
    setTouched((t) => ({ ...t, file: true }))
  }
  const removeFile = () => {
    setFile(null)
    if (fileRef.current) fileRef.current.value = ''
  }

  const reset = () => {
    setValues({ ...EMPTY, appliance: initialAppliance })
    setFile(null)
    setTouched({})
    setStatus('idle')
    setErrorText('')
  }

  const submit = async (e) => {
    e.preventDefault()
    // Honeypot: real visitors never fill this in
    if (values.website) return
    setTouched({ name: true, phone: true, appliance: true, location: true, message: true, file: true })
    const found = validate(values, file)
    const firstKey = Object.keys(found)[0]
    if (firstKey) {
      formRef.current?.querySelector(`[name="${firstKey === 'file' ? 'attachment' : firstKey}"]`)?.focus()
      return
    }

    const waUrl = whatsappLink(buildMessage(values))

    // No endpoint configured: open WhatsApp with the entered details instead.
    if (!SITE.formEndpoint) {
      window.open(waUrl, '_blank', 'noopener,noreferrer')
      setStatus('whatsapp')
      return
    }

    setStatus('submitting')
    setErrorText('')
    try {
      const body = new FormData()
      body.append('name', values.name.trim())
      body.append('phone', values.phone.trim())
      body.append('appliance', APPLIANCE_OPTIONS.find((o) => o.value === values.appliance)?.label || values.appliance)
      body.append('location', values.location.trim())
      body.append('message', values.message.trim())
      body.append('_subject', `New repair request: ${values.name.trim()}`)
      if (file) body.append('attachment', file)
      const res = await fetch(SITE.formEndpoint, { method: 'POST', body, headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error('Request failed')
      setStatus('success')
    } catch {
      setErrorText('We could not send your request just now. Please try again, or send it to us on WhatsApp instead.')
      setStatus('error')
    }
  }

  const resolvedName = values.name.trim().split(' ')[0]

  if (status === 'success') {
    return (
      <div className="form-result form-result--success" role="status">
        <CheckCircle2 size={48} strokeWidth={1.8} aria-hidden="true" />
        <h3>Thank you{resolvedName ? `, ${resolvedName}` : ''}. Your request has been sent.</h3>
        <p>We will review your details and get back to you on {values.phone || 'the number you provided'}. For urgent issues, you can also call or WhatsApp {SITE.phoneDisplay}.</p>
        <div className="form-result__actions">
          <Button variant="secondary" onClick={reset}>Send another request</Button>
          <Button href={whatsappLink(buildMessage(values))} external icon={MessageCircle} variant="outline">Follow up on WhatsApp</Button>
        </div>
      </div>
    )
  }

  if (status === 'whatsapp') {
    return (
      <div className="form-result form-result--success" role="status">
        <MessageCircle size={48} strokeWidth={1.8} aria-hidden="true" />
        <h3>Almost done. Send your request on WhatsApp.</h3>
        <p>We have opened WhatsApp with your details filled in. Press send in the chat to complete your request.{file ? ' Your photo cannot be attached automatically, so please add it to the chat.' : ''}</p>
        <div className="form-result__actions">
          <Button href={whatsappLink(buildMessage(values))} external icon={MessageCircle}>Open WhatsApp again</Button>
          <Button variant="outline" onClick={reset}>Edit my details</Button>
        </div>
      </div>
    )
  }

  const field = (name, label, props = {}, hint, Icon) => {
    const err = showError(name)
    return (
      <div className={`field${err ? ' field--error' : ''}`}>
        <label htmlFor={`f-${name}`}>{Icon && <Icon size={16} aria-hidden="true" />}{label}</label>
        <input
          id={`f-${name}`}
          name={name}
          value={values[name]}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={err ? 'true' : 'false'}
          aria-describedby={err ? `f-${name}-err` : hint ? `f-${name}-hint` : undefined}
          {...props}
        />
        {hint && !err && <p className="field__hint" id={`f-${name}-hint`}>{hint}</p>}
        {err && <p className="field__error" id={`f-${name}-err`}><AlertCircle size={16} aria-hidden="true" /> {err}</p>}
      </div>
    )
  }

  return (
    <form ref={formRef} className="contact-form" onSubmit={submit} noValidate aria-label="Repair request form">
      <div className="form-grid">
        {field('name', 'Full name', { type: 'text', autoComplete: 'name', placeholder: 'e.g. Jane Wanjiru' }, undefined, User)}
        {field('phone', 'Phone number', { type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: '0712 345 678' }, undefined, Phone)}

        <div className={`field${showError('appliance') ? ' field--error' : ''}`}>
          <label htmlFor="f-appliance"><Wrench size={16} aria-hidden="true" />Appliance type</label>
          <select
            id="f-appliance"
            name="appliance"
            value={values.appliance}
            onChange={onChange}
            onBlur={onBlur}
            aria-invalid={showError('appliance') ? 'true' : 'false'}
            aria-describedby={showError('appliance') ? 'f-appliance-err' : undefined}
          >
            <option value="">Select an appliance</option>
            {APPLIANCE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          {showError('appliance') && <p className="field__error" id="f-appliance-err"><AlertCircle size={16} aria-hidden="true" /> {errors.appliance}</p>}
        </div>

        {field('location', 'Preferred repair location', { type: 'text', autoComplete: 'address-level2', placeholder: 'e.g. Ruiru, Kimbo' }, undefined, MapPin)}
      </div>

      <div className={`field${showError('message') ? ' field--error' : ''}`}>
        <label htmlFor="f-message"><MessageSquareText size={16} aria-hidden="true" />Describe the problem</label>
        <textarea
          id="f-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={onChange}
          onBlur={onBlur}
          placeholder="Brand, what the appliance is doing, and when it started"
          aria-invalid={showError('message') ? 'true' : 'false'}
          aria-describedby={showError('message') ? 'f-message-err' : undefined}
        />
        {showError('message') && <p className="field__error" id="f-message-err"><AlertCircle size={16} aria-hidden="true" /> {errors.message}</p>}
      </div>

      {/* Honeypot field for basic spam protection */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-website">Website</label>
        <input id="f-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange} />
      </div>

      {SITE.formEndpoint && (
      <div className={`field${showError('file') ? ' field--error' : ''}`}>
        <span className="field__label" id="attachment-label">Photo of the appliance (optional)</span>
        <div className="file-drop">
          <input ref={fileRef} id="f-attachment" name="attachment" type="file" accept="image/*" onChange={onFile} aria-labelledby="attachment-label" aria-describedby="f-attachment-hint" />
          {!file ? (
            <label htmlFor="f-attachment" className="file-drop__prompt">
              <Paperclip size={20} aria-hidden="true" />
              <span>Choose a photo (JPG, PNG, WebP, up to {MAX_FILE_MB} MB)</span>
            </label>
          ) : (
            <div className="file-drop__chosen">
              {preview && <img src={preview} alt="Preview of the selected appliance photo" />}
              <span className="file-drop__name">{file.name}</span>
              <button type="button" onClick={removeFile} aria-label="Remove selected photo"><X size={18} aria-hidden="true" /></button>
            </div>
          )}
        </div>
        <p className="field__hint" id="f-attachment-hint">Photos help us understand the problem before the visit.</p>
        {showError('file') && <p className="field__error"><AlertCircle size={16} aria-hidden="true" /> {errors.file}</p>}
      </div>
      )}

      {status === 'error' && (
        <div className="form-alert" role="alert">
          <AlertCircle size={20} aria-hidden="true" />
          <div>
            <p>{errorText}</p>
            <a href={whatsappLink(buildMessage(values))} target="_blank" rel="noopener noreferrer">Send on WhatsApp instead</a>
          </div>
        </div>
      )}

      <div className="form-actions">
        <Button type="submit" size="lg" disabled={status === 'submitting'} icon={status === 'submitting' ? Loader2 : Send} full>
          {status === 'submitting' ? 'Sending…' : 'Submit Repair Request'}
        </Button>
        <p className="form-actions__note">
          {SITE.formEndpoint
            ? 'We will contact you using the phone number you provide.'
            : 'Pressing submit opens WhatsApp with your details filled in. Send the message there and attach a photo of the fault if you can.'}
        </p>
      </div>
    </form>
  )
}
