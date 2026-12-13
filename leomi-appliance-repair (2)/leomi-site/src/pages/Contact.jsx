import { Phone, MessageCircle, Mail, MapPin, Clock, Camera, Wrench, Navigation } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Button from '../components/Button'
import ContactForm from '../components/ContactForm'
import Reveal from '../components/Reveal'
import { SITE, mailLink, telLink, whatsappLink } from '../config/site'

const TIPS = [
  { icon: Wrench, text: 'Mention the brand and model if you know them.' },
  { icon: Camera, text: 'Send a photo or short video of the fault if you can.' },
  { icon: Navigation, text: 'Share your area or estate so we can confirm coverage.' },
]

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact Us: Book an Appliance Repair"
        description="Book an appliance repair with Leomi. Call or WhatsApp 0796 844 777, email us or send a repair request. We come to you across Nairobi and Kiambu."
        path="/contact"
      />
      <PageHero
        eyebrow="Contact Us"
        title="Get in touch with Leomi"
        text="Tell us what is going wrong with your appliance. Call, message us on WhatsApp or send a request below, and we will help you with the next steps."
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="section" aria-label="Contact details and request form">
        <div className="container contact-layout">
          <Reveal className="contact-info" x={-24} y={0}>
            <h2 className="contact-info__title">Talk to us directly</h2>
            <ul className="contact-cards">
              <li className="contact-card">
                <span className="contact-card__icon"><Phone size={22} aria-hidden="true" /></span>
                <div>
                  <h3>Phone</h3>
                  <p>{SITE.phoneDisplay}</p>
                  <Button href={telLink} size="sm" icon={Phone}>Call Leomi</Button>
                </div>
              </li>
              <li className="contact-card">
                <span className="contact-card__icon"><MessageCircle size={22} aria-hidden="true" /></span>
                <div>
                  <h3>WhatsApp</h3>
                  <p>Send photos, videos and details</p>
                  <Button href={whatsappLink()} external size="sm" variant="secondary" icon={MessageCircle}>WhatsApp Us</Button>
                </div>
              </li>
              <li className="contact-card">
                <span className="contact-card__icon"><Mail size={22} aria-hidden="true" /></span>
                <div>
                  <h3>Email</h3>
                  <p className="break">{SITE.email}</p>
                  <Button href={mailLink()} size="sm" variant="outline" icon={Mail}>Email Us</Button>
                </div>
              </li>
              <li className="contact-card">
                <span className="contact-card__icon"><MapPin size={22} aria-hidden="true" /></span>
                <div>
                  <h3>Service area</h3>
                  <p>{SITE.coverage}</p>
                  <small>We come to your home</small>
                </div>
              </li>
              <li className="contact-card">
                <span className="contact-card__icon"><Clock size={22} aria-hidden="true" /></span>
                <div>
                  <h3>Opening hours</h3>
                  {SITE.hours.map((h) => <p key={h.days}><strong>{h.days}:</strong> {h.time}</p>)}
                </div>
              </li>
            </ul>
            <div className="tips">
              <h3>For a faster response</h3>
              <ul>
                {TIPS.map(({ icon: Icon, text }) => (
                  <li key={text}><Icon size={18} aria-hidden="true" /><span>{text}</span></li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className="contact-form-wrap" x={24} y={0} id="book">
            <div className="form-card">
              <h2 className="form-card__title">Request a technician</h2>
              <p className="form-card__text">Fill in the details below and we will get back to you.</p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
