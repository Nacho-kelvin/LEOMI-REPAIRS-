import { Link } from 'react-router-dom'
import { ArrowRight, CalendarCheck, CheckCircle2, Zap, Droplets, Sun, ShieldCheck } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Button from '../components/Button'
import WhatsAppButton from '../components/WhatsAppButton'
import SectionHeading from '../components/SectionHeading'
import CTASection from '../components/CTASection'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal'
import { getIcon } from '../components/icons'
import { SERVICES } from '../data/services'
import { IMAGES } from '../assets/images'

const GENERAL = [
  { icon: Zap, title: 'Protect against power problems', text: 'Unstable power can harm compressors and control boards. Plug fridges, freezers and washing machines into sockets that are in good condition, and ask us about surge protection if your area has frequent outages or fluctuations.' },
  { icon: Droplets, title: 'Keep moisture and water in check', text: 'Wipe up spills and leaks promptly, keep water away from sockets and plugs, and never use a wet-handed switch or plug. Check hoses on washing machines for cracks or bulges from time to time.' },
  { icon: Sun, title: 'Give appliances room to breathe', text: 'Fridges, ovens and air conditioners need airflow. Keep vents, grilles and coils clear of dust, boxes and cloth.' },
  { icon: ShieldCheck, title: 'Read the manual once', text: 'It lists the right cleaning, capacity and detergent guidance for your exact model, and often explains what the error codes mean.' },
]

const SEASONAL = [
  { title: 'Before the hot season', points: ['Book an air conditioner service before the heat arrives, not during it', 'Clean or rinse indoor AC filters', 'Check the fridge door seals and clean the coils so it copes with warmer rooms'] },
  { title: 'During the rainy season', points: ['Keep outdoor AC units clear of fallen leaves and debris', 'Check that washing machine hoses and the area around them are dry', 'Avoid using appliances with damp hands or on damp floors'] },
  { title: 'When you are away or travelling', points: ['Empty and defrost a fridge that will be off for a long time, and leave the door open', 'Turn off washing machines at the tap before leaving them for a long period', 'Switch gas supplies off at the cylinder'] },
]

const WARNINGS = [
  'A burning smell, smoke or sparks',
  'The smell of gas',
  'Water near plugs, sockets or electrical parts',
  'Repeated tripping of the breaker',
  'A loud grinding or banging that is new',
  'Any appliance that shocks you when you touch it',
]

export default function CareGuide() {
  return (
    <>
      <Seo
        title="Appliance Care Guide: Keep Appliances Running Longer"
        description="Practical care tips for refrigerators, washing machines, air conditioners, microwaves and ovens, plus seasonal advice and the warning signs that mean you should call a technician."
        path="/care-guide"
      />
      <PageHero
        eyebrow="Care Guide"
        title="Keep your appliances running longer"
        text="Simple habits, seasonal checks and clear warning signs. A little care between repairs saves money and stops small faults becoming big ones."
        breadcrumbs={[{ label: 'Care Guide' }]}
        image={IMAGES.refrigerator}
        imageAlt="Open refrigerator with clean glass shelves and door bins"
        imagePosition="50% 35%"
      >
        <Button to="/contact" size="lg" icon={CalendarCheck}>Book a Repair</Button>
        <WhatsAppButton size="lg" />
      </PageHero>

      <section className="section" aria-labelledby="general-title">
        <div className="container">
          <SectionHeading id="general-title" eyebrow="For every appliance" title="Four habits that protect them all" />
          <Stagger className="info-grid">
            {GENERAL.map(({ icon: Icon, title, text }) => (
              <StaggerItem key={title}>
                <article className="info-card">
                  <span className="checklist__icon"><Icon size={24} aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="by-title">
        <div className="container">
          <SectionHeading id="by-title" eyebrow="Appliance by appliance" title="Care tips for each appliance" text="Jump to the appliance you want, or read through them all." />
          <ul className="guide-anchor-nav">
            {SERVICES.map((s) => <li key={s.slug}><a href={`#${s.slug}`}>{s.short}</a></li>)}
          </ul>
          {SERVICES.map((s) => {
            const Icon = getIcon(s.icon)
            return (
              <Reveal as="article" key={s.slug} className="guide-block" id={s.slug}>
                <div className="guide-block__head">
                  <span className="checklist__icon"><Icon size={24} aria-hidden="true" /></span>
                  <h2>{s.name}</h2>
                </div>
                <h3>Everyday care</h3>
                <ul>{s.care.map((c) => <li key={c}>{c}</li>)}</ul>
                <h3>Stop using it and call us if</h3>
                <ul>{s.stopIf.map((c) => <li key={c}>{c}</li>)}</ul>
                <Link to={s.path} className="guide-block__link">See the {s.short.toLowerCase()} repair page <ArrowRight size={16} aria-hidden="true" style={{ marginLeft: 6 }} /></Link>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="section" aria-labelledby="season-title">
        <div className="container">
          <SectionHeading id="season-title" eyebrow="Through the year" title="Seasonal checks" text="Small checks at the right time of year." />
          <Stagger className="info-grid info-grid--three">
            {SEASONAL.map((b) => (
              <StaggerItem key={b.title}>
                <article className="info-card">
                  <h3>{b.title}</h3>
                  <ul>{b.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section--navy" aria-labelledby="warn-title">
        <div className="container container--narrow">
          <SectionHeading id="warn-title" light eyebrow="Do not wait" title="Warning signs that mean stop and call" text="If you see any of these, switch the appliance off at the socket where it is safe to do so, and contact us." />
          <Reveal>
            <ul className="problem-grid" style={{ maxWidth: 'none' }}>
              {WARNINGS.map((w) => (
                <li key={w} className="problem"><CheckCircle2 size={22} strokeWidth={2.1} aria-hidden="true" /><span>{w}</span></li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CTASection title="Spotted a warning sign?" text="Tell us what you are seeing and where you are. We will guide you through the next steps." />
    </>
  )
}
