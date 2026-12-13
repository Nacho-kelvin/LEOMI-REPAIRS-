import { Link } from 'react-router-dom'
import { Phone, MessageCircle, Mail, MapPin, Clock } from 'lucide-react'
import Logo from './Logo'
import { MORE_LINKS, NAV_LINKS, SITE, mailLink, telLink, whatsappLink } from '../config/site'
import { SERVICES } from '../data/services'
import { getIcon } from './icons'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__col footer__col--brand">
          <Logo size="footer" />
          <p className="footer__about">
            Professional appliance repair and maintenance for homes across Nairobi and Kiambu: refrigerators, washing machines, air conditioners, microwaves, ovens and cooktops.
          </p>
          <ul className="footer__contact">
            <li><Phone size={18} aria-hidden="true" /><a href={telLink}>{SITE.phoneDisplay}</a></li>
            <li><MessageCircle size={18} aria-hidden="true" /><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp us</a></li>
            <li><Mail size={18} aria-hidden="true" /><a href={mailLink()}>{SITE.email}</a></li>
            <li><MapPin size={18} aria-hidden="true" /><span>Serving {SITE.coverage}</span></li>
          </ul>
        </div>

        <nav className="footer__col" aria-label="Quick links">
          <h2 className="footer__heading">Quick Links</h2>
          <ul className="footer__links">
            {[...NAV_LINKS, ...MORE_LINKS].map((l) => (
              <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav className="footer__col" aria-label="Our services">
          <h2 className="footer__heading">Repair Services</h2>
          <ul className="footer__links">
            {SERVICES.map((s) => {
              const Icon = getIcon(s.icon)
              return <li key={s.slug}><Link className="footer__service" to={s.path}><Icon size={16} aria-hidden="true" />{s.name}</Link></li>
            })}
          </ul>
        </nav>

        <div className="footer__col">
          <h2 className="footer__heading">Hours &amp; Areas</h2>
          <ul className="footer__hours">
            {SITE.hours.map((h) => (
              <li key={h.days}>
                <Clock size={18} aria-hidden="true" />
                <span><strong>{h.days}:</strong> {h.time}</span>
              </li>
            ))}
          </ul>
          <p className="footer__areas-title">Where we operate</p>
          <p className="footer__areas">
            Nairobi and Kiambu County, including towns, estates and neighbourhoods across both counties.
          </p>
          <Link className="footer__more" to="/service-areas">View service areas</Link>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <p>{SITE.tagline}</p>
        </div>
      </div>
    </footer>
  )
}
