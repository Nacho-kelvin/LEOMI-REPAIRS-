import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, CalendarCheck } from 'lucide-react'
import Button from './Button'
import { getIcon } from './icons'

/**
 * variant "compact": whole card links to the service page (home page grid).
 * variant "detailed": image, problems list and two actions (services overview).
 */
export default function ServiceCard({ service, variant = 'compact', reverse = false }) {
  const Icon = getIcon(service.icon)

  if (variant === 'detailed') {
    return (
      <article className={`service-row${reverse ? ' service-row--reverse' : ''}`}>
        <Link to={service.path} className="service-row__media" aria-label={`View ${service.name}`} tabIndex={-1}>
          <img src={service.image} alt={service.imageAlt} loading="lazy" decoding="async" style={{ objectPosition: service.imagePosition }} />
          <span className="service-row__badge"><Icon size={24} strokeWidth={1.8} aria-hidden="true" /></span>
        </Link>
        <div className="service-row__body">
          <h3 className="service-row__title"><Link to={service.path}>{service.name}</Link></h3>
          <p className="service-row__text">{service.summary}</p>
          <p className="service-row__label">Common problems we handle</p>
          <ul className="check-list">
            {service.problems.slice(0, 5).map((p) => (
              <li key={p}><CheckCircle2 size={18} strokeWidth={2.2} aria-hidden="true" /><span>{p}</span></li>
            ))}
          </ul>
          <div className="service-row__actions">
            <Button to={service.path} variant="secondary" iconRight={ArrowRight}>View Service</Button>
            <Button to={`/contact?service=${service.contactValue}`} icon={CalendarCheck}>Book a Repair</Button>
          </div>
        </div>
      </article>
    )
  }

  return (
    <Link to={service.path} className="service-card" aria-label={`${service.name}: view service`}>
      <span className="service-card__media">
        <span className="service-card__img">
          <img src={service.image} alt={service.imageAlt} loading="lazy" decoding="async" width="800" height="500" style={{ objectPosition: service.imagePosition }} />
        </span>
        <span className="service-card__badge"><Icon size={26} strokeWidth={1.8} aria-hidden="true" /></span>
      </span>
      <span className="service-card__body">
        <span className="service-card__title">{service.name}</span>
        <span className="service-card__text">{service.summary}</span>
        <span className="service-card__link">
          Learn More <ArrowRight size={18} aria-hidden="true" />
        </span>
      </span>
    </Link>
  )
}
