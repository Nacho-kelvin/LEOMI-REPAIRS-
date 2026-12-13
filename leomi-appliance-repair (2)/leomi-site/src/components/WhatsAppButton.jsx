import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import Button from './Button'
import { whatsappLink } from '../config/site'
import { SERVICES } from '../data/services'

export const bookingMessage = (label) =>
  label
    ? `Hello Leomi, I would like to book a ${label}. Please assist me.`
    : 'Hello Leomi, I would like to book an appliance repair. Please assist me.'

/** Reusable WhatsApp button with a pre-filled message. */
export default function WhatsAppButton({ message, label = 'Chat on WhatsApp', variant = 'whatsapp', children, ...props }) {
  return (
    <Button
      href={whatsappLink(message)}
      external
      variant={variant}
      icon={MessageCircle}
      {...props}
    >
      {children || label}
    </Button>
  )
}

/** Floating WhatsApp action; message adapts to the service page being viewed. */
export function FloatingWhatsApp() {
  const { pathname } = useLocation()
  const service = SERVICES.find((s) => s.path === pathname)
  const message = bookingMessage(service?.whatsappLabel)
  // On phones the button waits until the visitor has scrolled past the first screen, so it never covers the hero photo.
  const [past, setPast] = useState(false)
  useEffect(() => {
    const on = () => setPast(window.scrollY > 520)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <a
      className={`whatsapp-fab${past ? ' is-visible' : ''}`}
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Leomi on WhatsApp"
    >
      <MessageCircle size={26} strokeWidth={2} aria-hidden="true" />
      <span className="whatsapp-fab__label">Chat on WhatsApp</span>
    </a>
  )
}
