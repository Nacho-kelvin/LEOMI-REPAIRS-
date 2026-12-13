import { Link } from 'react-router-dom'
import { ArrowRight, CalendarCheck } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Button from '../components/Button'
import WhatsAppButton from '../components/WhatsAppButton'
import ServiceCard from '../components/ServiceCard'
import CTASection from '../components/CTASection'
import ResourceLinks from '../components/ResourceLinks'
import { CheckCircle2, ClipboardCheck, Hammer, ShieldCheck, Search } from 'lucide-react'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal'
import { getIcon } from '../components/icons'
import { SERVICES } from '../data/services'
import { IMAGES } from '../assets/images'

// General, safe upkeep habits for each appliance, each linking to the matching repair page.
const CARE_TIPS = [
  { slug: 'refrigerator-repair', tip: 'Leave a small gap behind and around the fridge so air can circulate, and wipe the door seals now and then so the doors close firmly.' },
  { slug: 'washing-machine-repair', tip: 'Avoid overloading the drum, and leave the door slightly open after a wash so the inside can dry out.' },
  { slug: 'air-conditioner-repair', tip: 'Clean the indoor filters regularly. Clogged filters make the unit work harder and cool less.' },
  { slug: 'microwave-repair', tip: 'Never run a microwave empty, and keep the door seal and hinges clean so the door always shuts properly.' },
  { slug: 'oven-cooktop-repair', tip: 'Keep burner ports clean. If you smell gas, stop using the appliance, open windows and call us before using it again.' },
]


const INCLUDED = [
  { icon: Search, title: 'A proper diagnosis', text: 'We inspect the appliance and find the real cause before anything is repaired.' },
  { icon: ClipboardCheck, title: 'A clear quote', text: 'You are told the price, including any part, before work begins.' },
  { icon: Hammer, title: 'A careful repair', text: 'We carry out the repair you approved, and explain what was done.' },
  { icon: ShieldCheck, title: 'Testing before we leave', text: 'We test the appliance with you so you know it is working properly.' },
]

const NOT_LISTED = [
  'Another household appliance, such as a dishwasher, water dispenser or cooker hood? Message us the brand and the fault.',
  'Moving house and need an appliance checked or reinstalled? Ask us what we can arrange.',
  'Not sure what is wrong? Describe the symptoms and send a photo or video. We will point you in the right direction.',
]

export default function Services() {
  return (
    <>
      <Seo
        title="Appliance Repair Services in Nairobi & Kiambu"
        description="Refrigerator, washing machine, air conditioner, microwave and oven and cooktop repair across Nairobi and Kiambu. Clear quotes before work begins. Book a Leomi technician."
        path="/services"
      />
      <PageHero
        eyebrow="Our Services"
        title="Appliance repair for every corner of your home"
        text="Five appliance categories, one dependable team. Choose your appliance below to see the problems we handle and how a repair works."
        breadcrumbs={[{ label: 'Services' }]}
        image={IMAGES.washingRoom}
        imageAlt="Front-loading washing machine in a bright, tidy laundry corner"
        imagePosition="55% 55%"
      >
        <Button to="/contact" size="lg" icon={CalendarCheck}>Book a Repair</Button>
        <WhatsAppButton size="lg" />
      </PageHero>

      <section className="section" aria-labelledby="all-services-title">
        <h2 id="all-services-title" className="sr-only">All appliance repair services</h2>
        <div className="container service-list">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug}>
              <ServiceCard service={s} variant="detailed" reverse={i % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="care-title">
        <div className="container">
          <Reveal className="section-heading section-heading--center">
            <h2 id="care-title" className="section-heading__title">Simple care tips between repairs</h2>
            <p className="section-heading__text">A few small habits help appliances last longer and spot problems early.</p>
          </Reveal>
          <Stagger className="care-grid">
            {CARE_TIPS.map(({ slug, tip }) => {
              const sv = SERVICES.find((x) => x.slug === slug)
              const Icon = getIcon(sv.icon)
              return (
                <StaggerItem key={slug} className="why__item care-card">
                  <span className="why__icon"><Icon size={24} strokeWidth={1.9} aria-hidden="true" /></span>
                  <h3>{sv.name}</h3>
                  <p>{tip}</p>
                  <Link className="care-card__link" to={sv.path}>Learn More <ArrowRight size={16} aria-hidden="true" /></Link>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </section>


      <section className="section" aria-labelledby="included-title">
        <div className="container">
          <Reveal className="section-heading section-heading--center">
            <h2 id="included-title" className="section-heading__title">What every repair includes</h2>
            <p className="section-heading__text">The same standards apply whether it is a fridge, a washing machine or an air conditioner.</p>
          </Reveal>
          <Stagger className="info-grid">
            {INCLUDED.map(({ icon: Icon, title, text }) => (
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

      <section className="section section--soft" aria-labelledby="notlisted-title">
        <div className="container container--narrow">
          <Reveal className="section-heading section-heading--center">
            <h2 id="notlisted-title" className="section-heading__title">Appliance not on the list?</h2>
            <p className="section-heading__text">Ask us. We will tell you honestly whether we can help.</p>
          </Reveal>
          <Reveal>
            <ul className="problem-grid" style={{ gridTemplateColumns: '1fr' }}>
              {NOT_LISTED.map((t) => (
                <li key={t} className="problem"><CheckCircle2 size={22} strokeWidth={2.1} aria-hidden="true" /><span>{t}</span></li>
              ))}
            </ul>
          </Reveal>
          <div className="section__action">
            <WhatsAppButton message="Hello Leomi, I have an appliance that is not listed on your website. Can you help? " />
          </div>
        </div>
      </section>

      <ResourceLinks />

      <CTASection
        title="Not sure which service you need?"
        text="Describe the problem and send a photo or video if you can. We will point you in the right direction."
      />
    </>
  )
}
