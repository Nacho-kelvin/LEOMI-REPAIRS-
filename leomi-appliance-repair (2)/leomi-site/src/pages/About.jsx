import { Link } from 'react-router-dom'
import { ArrowRight, CalendarCheck, MessageSquareText, Search, ClipboardCheck, Clock, Wrench, MapPin } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Button from '../components/Button'
import WhatsAppButton from '../components/WhatsAppButton'
import SectionHeading from '../components/SectionHeading'
import CTASection from '../components/CTASection'
import ResourceLinks from '../components/ResourceLinks'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal'
import Slider from '../components/Slider'
import { getIcon } from '../components/icons'
import { IMAGES } from '../assets/images'
import { SERVICES, WHY_CHOOSE } from '../data/services'

const APPROACH = [
  { icon: MessageSquareText, title: 'We listen first', text: 'You know how your appliance has been behaving. We start by understanding what you have noticed.' },
  { icon: Search, title: 'We diagnose properly', text: 'We inspect the appliance to find the real cause, then explain it in plain language.' },
  { icon: ClipboardCheck, title: 'We quote before we start', text: 'You receive a clear price before any work begins, so the decision stays with you.' },
  { icon: Clock, title: 'We respect your time', text: 'We agree a visit window and keep you informed. If we are running late, we call you.' },
]

const STANDARDS = [
  { icon: ClipboardCheck, title: 'No work without your approval', text: 'Nothing is repaired until you have heard the diagnosis, seen the price and said yes.' },
  { icon: MessageSquareText, title: 'No jargon', text: 'You will understand what is wrong, what we recommend and what it involves.' },
  { icon: Search, title: 'No pressure to replace', text: 'If your appliance is worth repairing, we say so. If it is not, we explain why and leave the decision with you.' },
  { icon: Wrench, title: 'No leaving it untested', text: 'A job is only finished when your appliance is working, so we test it with you before we go.' },
]

export default function About() {
  return (
    <>
      <Seo
        title="About Us: Home Appliance Repair Team"
        description="Leomi Appliances Solutions: 7 years repairing home appliances across Nairobi and Kiambu, with clear quotes and honest advice."
        path="/about"
      />
      <PageHero
        eyebrow="About Leomi"
        title="Appliance repair you can depend on"
        text="Leomi Appliances helps homes across Nairobi and Kiambu get broken appliances working again, with clear communication from the first message to the final test."
        breadcrumbs={[{ label: 'About Us' }]}
        image={IMAGES.tools}
        imageAlt="Cordless drill, screwdriver and measuring tools laid out on a workbench"
        imagePosition="50% 55%"
      >
        <Button to="/contact" size="lg" icon={CalendarCheck}>Book a Repair</Button>
        <WhatsAppButton size="lg" />
      </PageHero>

      {/* WHO WE ARE */}
      <section className="section" aria-labelledby="who-title">
        <div className="container split">
          <figure className="about__figure about__figure--light">
            <div className="about__photo">
              <img
                src={IMAGES.technician}
                alt="Portrait of the Leomi technician in navy overalls with a lanyard and a blue hard hat, holding a screwdriver"
                width="900"
                height="1200"
                loading="lazy"
                decoding="async"
              />
            </div>
            <img className="about__inset" src={IMAGES.tools} alt="" width="400" height="300" loading="lazy" decoding="async" />
            <figcaption><Wrench size={16} aria-hidden="true" /> The Leomi technician</figcaption>
          </figure>
          <Reveal className="split__content">
            <p className="eyebrow">Who we are</p>
            <h2 id="who-title" className="section-heading__title">A home appliance repair team that comes to you.</h2>
            <p className="lead-text">
              Leomi Appliances Solutions has been repairing home appliances for 7 years. We repair and maintain the appliances that keep Kenyan households running, and we serve customers across Nairobi and Kiambu.
            </p>
            <p className="lead-text">
              Our focus is simple: find out what is really wrong, tell you honestly what it will take to fix, and do the job properly. Fast. Reliable. Trusted.
            </p>
            <div className="mini-stats">
              <span><MapPin size={18} aria-hidden="true" /> Nairobi and Kiambu County</span>
              <span><Wrench size={18} aria-hidden="true" /> Five appliance categories</span>
            </div>
          </Reveal>

        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="section section--soft" aria-labelledby="what-title">
        <div className="container">
          <SectionHeading
            id="what-title"
            eyebrow="What we do"
            title="Repair and maintenance for five key appliances"
            text="From the kitchen to the laundry room, we cover the appliances most households rely on every day."
          />
          <Stagger className="mini-service-grid">
            {SERVICES.map((s) => {
              const Icon = getIcon(s.icon)
              return (
                <StaggerItem key={s.slug}>
                  <Link to={s.path} className="mini-service">
                    <span className="mini-service__icon"><Icon size={26} strokeWidth={1.8} aria-hidden="true" /></span>
                    <span className="mini-service__name">{s.name}</span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </section>

      {/* STANDARDS */}
      <section className="section section--soft" aria-labelledby="standards-title">
        <div className="container">
          <SectionHeading
            id="standards-title"
            eyebrow="What you can count on"
            title="Four things you will never get from us"
            text="Seven years in the repair business has taught us what people want from a technician, and what they do not."
          />
          <Stagger className="info-grid">
            {STANDARDS.map(({ icon: Icon, title, text }) => (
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

      {/* COMMITMENT + APPROACH */}
      <section className="section" aria-labelledby="approach-title">
        <div className="container">
          <SectionHeading
            id="approach-title"
            eyebrow="Our commitment"
            title="Reliable repair, and customer service to match"
            text="We treat every call as a household that needs its appliance working again. That means clear answers, honest advice and communication you can rely on."
          />
          <Reveal><Slider label="Our approach" breakpoint="md" trackClassName="feature-grid feature-grid--four">
            {APPROACH.map(({ icon: Icon, title, text }) => (
              <article key={title} className="feature-card">
                <span className="feature-card__icon"><Icon size={24} strokeWidth={1.9} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </Slider></Reveal>
        </div>
      </section>

      {/* COVERAGE + WHY */}
      <section className="section section--navy" aria-labelledby="about-why-title">
        <div className="container split">
          <Reveal className="split__content">
            <p className="eyebrow eyebrow--gold">Our service coverage</p>
            <h2 id="about-why-title" className="section-heading__title section-heading__title--light">Serving homes across Nairobi and Kiambu</h2>
            <p className="lead-text lead-text--light">
              We take call-outs across Nairobi and Kiambu County, including Juja, Thika, Ruiru, Kikuyu, Limuru, Ruaka, Kasarani, Westlands, Kilimani and Nairobi CBD. We confirm coverage with you before booking a visit.
            </p>
            <Button to="/service-areas" iconRight={ArrowRight}>View Service Areas</Button>
          </Reveal>
          <Stagger className="why-list">
            {WHY_CHOOSE.map((w) => {
              const Icon = getIcon(w.icon)
              return (
                <StaggerItem key={w.title} className="why-list__item">
                  <span className="feature-card__icon"><Icon size={22} strokeWidth={1.9} aria-hidden="true" /></span>
                  <div>
                    <h3>{w.title}</h3>
                    <p>{w.text}</p>
                  </div>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </section>

      <ResourceLinks soft />

      <CTASection
        title="Let's get your appliance working again."
        text="Contact Leomi today and tell us what is going wrong. We will guide you through the next steps."
      />
    </>
  )
}
