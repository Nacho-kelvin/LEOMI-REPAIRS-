import { Link } from 'react-router-dom'
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Reveal from './Reveal'
import ContactForm from './ContactForm'
import { SITE, mailLink, telLink, whatsappLink } from '../config/site'

/** Home page contact + booking block: direct contact details beside the repair request form. */
export default function ContactSection() {
  return (
    <section className="section contact-band" id="book" aria-labelledby="contact-title">
      <div className="container contact-band__grid">
        <Reveal x={-24} y={0} className="contact-panel">
          <h2 id="contact-title" className="contact-panel__title">Book a repair</h2>
          <p className="contact-panel__text">
            Tell us which appliance is giving you trouble. Call, WhatsApp or send the form and we will confirm a visit time.
          </p>

          <ul className="contact-panel__list">
            <li>
              <a className="contact-link" href={telLink}>
                <span className="contact-link__icon"><Phone size={22} aria-hidden="true" /></span>
                <span>
                  <small>Call us</small>
                  <strong>{SITE.phoneDisplay}</strong>
                </span>
              </a>
            </li>
            <li>
              <a className="contact-link" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <span className="contact-link__icon contact-link__icon--wa"><MessageCircle size={22} aria-hidden="true" /></span>
                <span>
                  <small>WhatsApp</small>
                  <strong>Chat with us now</strong>
                </span>
              </a>
            </li>
            <li>
              <a className="contact-link" href={mailLink()}>
                <span className="contact-link__icon"><Mail size={22} aria-hidden="true" /></span>
                <span>
                  <small>Email</small>
                  <strong className="contact-link__email">{SITE.email}</strong>
                </span>
              </a>
            </li>
            <li className="contact-link contact-link--static">
              <span className="contact-link__icon"><MapPin size={22} aria-hidden="true" /></span>
              <span>
                <small>Service area</small>
                <strong>{SITE.coverage}</strong>
              </span>
            </li>
            <li className="contact-link contact-link--static">
              <span className="contact-link__icon"><Clock size={22} aria-hidden="true" /></span>
              <span>
                <small>Hours</small>
                <strong>{SITE.hours[0].days}: {SITE.hours[0].time}</strong>
                <em>{SITE.hours[1].days}: {SITE.hours[1].time}</em>
              </span>
            </li>
          </ul>
          <p className="contact-panel__faq">Questions first? <Link to="/faqs">Read our FAQs</Link></p>
        </Reveal>

        <Reveal x={24} y={0} className="form-card">
          <h3 className="form-card__title">Repair request</h3>
          <p className="form-card__text">Takes about a minute. We will use your phone number to confirm the visit.</p>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
