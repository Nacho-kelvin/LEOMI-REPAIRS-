import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, ClipboardList, HandCoins, Tag } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal, { Stagger, StaggerItem } from './Reveal'

const RESOURCES = [
  { to: '/how-it-works', icon: ClipboardList, title: 'How It Works', text: 'See every stage of a visit, from the first message to the final test, and how to prepare.' },
  { to: '/pricing-and-quotes', icon: HandCoins, title: 'Pricing & Quotes', text: 'How we quote, what affects the cost and how to decide between repair and replacement.' },
  { to: '/brands', icon: Tag, title: 'Brands We Repair', text: 'The brands we work on and where to find the model number on your appliance.' },
  { to: '/care-guide', icon: BookOpen, title: 'Appliance Care Guide', text: 'Everyday habits, seasonal checks and the warning signs that mean stop and call.' },
]

/** Four cards that point to the information pages. Used on Home, Services and About. */
export default function ResourceLinks({ title = 'Helpful guides before you book', text = 'Straight answers on how we work, what it costs and how to look after your appliances.', soft = false }) {
  return (
    <section className={`section${soft ? ' section--soft' : ''}`} aria-labelledby="resources-title">
      <div className="container">
        <SectionHeading id="resources-title" eyebrow="Guides" title={title} text={text} />
        <Stagger className="resource-grid">
          {RESOURCES.map(({ to, icon: Icon, title: t, text: x }) => (
            <StaggerItem key={to}>
              <Link to={to} className="resource">
                <span className="checklist__icon"><Icon size={24} aria-hidden="true" /></span>
                <h3>{t}</h3>
                <p>{x}</p>
                <span className="resource__link">Read more <ArrowRight size={16} aria-hidden="true" /></span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
