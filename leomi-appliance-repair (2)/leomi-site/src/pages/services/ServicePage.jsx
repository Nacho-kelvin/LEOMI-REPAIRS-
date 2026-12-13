import { Link, Navigate } from 'react-router-dom'
import { ArrowRight, CalendarCheck, CheckCircle2, Phone, AlertTriangle, Lightbulb, Search, ClipboardList, Sparkles, OctagonAlert, Scale } from 'lucide-react'
import Slider from '../../components/Slider'
import Seo from '../../components/Seo'
import PageHero from '../../components/PageHero'
import Button from '../../components/Button'
import WhatsAppButton, { bookingMessage } from '../../components/WhatsAppButton'
import SectionHeading from '../../components/SectionHeading'
import FAQAccordion from '../../components/FAQAccordion'
import ServiceCard from '../../components/ServiceCard'
import CTASection from '../../components/CTASection'
import Reveal, { Stagger, StaggerItem } from '../../components/Reveal'
import { getIcon } from '../../components/icons'
import { getService, WHY_CHOOSE } from '../../data/services'
import { SITE, telLink } from '../../config/site'

/** Shared template for the five individual service pages. */
export default function ServicePage({ slug }) {
  const service = getService(slug)
  if (!service) return <Navigate to="/services" replace />

  const related = service.related.map(getService).filter(Boolean)
  const message = bookingMessage(service.whatsappLabel)
  const isGas = slug === 'oven-cooktop-repair'
  const TipIcon = isGas ? AlertTriangle : Lightbulb

  return (
    <>
      <Seo
        title={service.seoTitle}
        description={service.seoDescription}
        path={service.path}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.name,
            description: service.summary,
            serviceType: service.name,
            areaServed: ['Nairobi', 'Kiambu County'],
            provider: { '@type': 'HomeAndConstructionBusiness', name: SITE.name, telephone: SITE.phoneTel },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${window.location.origin}/` },
              { '@type': 'ListItem', position: 2, name: 'Services', item: `${window.location.origin}/services` },
              { '@type': 'ListItem', position: 3, name: service.name, item: `${window.location.origin}${service.path}` },
            ],
          },
        ]}
      />

      <PageHero
        eyebrow="Our Services"
        title={service.name}
        text={`${service.tagline} ${service.summary}`}
        breadcrumbs={[{ label: 'Services', to: '/services' }, { label: service.name }]}
        image={service.image}
        imageAlt={service.imageAlt}
        imagePosition={service.imagePosition}
      >
        <Button to={`/contact?service=${service.contactValue}`} size="lg" icon={CalendarCheck}>Request a Technician</Button>
        <WhatsAppButton size="lg" message={message} />
        <Button href={telLink} variant="outline" size="lg" icon={Phone}>Call Leomi</Button>
      </PageHero>

      {/* INTRO */}
      <section className="section" aria-labelledby="intro-title">
        <div className="container split">
          <Reveal className="split__content">
            <p className="eyebrow">About this service</p>
            <h2 id="intro-title" className="section-heading__title">Professional {service.name.toLowerCase()}, explained clearly.</h2>
            {service.intro.map((p) => <p className="lead-text" key={p}>{p}</p>)}
            <div className={`callout${isGas ? ' callout--warn' : ''}`}>
              <TipIcon size={22} aria-hidden="true" />
              <p><strong>{isGas ? 'Gas safety: ' : 'While you wait: '}</strong>{service.tips}</p>
            </div>
            <p className="inline-links">
              Not sure we cover you? See our <Link to="/service-areas">service areas</Link> or read the <Link to="/faqs">general FAQs</Link>.
            </p>
          </Reveal>
          <Reveal className="split__media" x={30} y={0}>
            <div className="photo-frame photo-frame--landscape">
              <img src={service.secondaryImage} alt={service.secondaryAlt} loading="lazy" decoding="async" style={{ objectPosition: service.secondaryPosition }} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROBLEMS */}
      <section className="section section--soft" aria-labelledby="problems-title">
        <div className="container">
          <SectionHeading
            id="problems-title"
            eyebrow="Common Problems"
            title="Common problems we handle"
            text="If your issue is not listed, describe it to us and we will tell you whether we can help."
          />
          <Stagger className="problem-grid" as="ul">
            {service.problems.map((p) => (
              <StaggerItem as="li" key={p} className="problem">
                <CheckCircle2 size={22} strokeWidth={2.1} aria-hidden="true" />
                <span>{p}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>


      {/* SYMPTOM GUIDE */}
      {service.symptoms && (
        <section className="section" aria-labelledby="symptoms-title">
          <div className="container">
            <SectionHeading
              id="symptoms-title"
              eyebrow="Symptom Guide"
              title={`${service.short}: what the signs usually mean`}
              text="A plain-language guide to the most common symptoms, what tends to cause them and what you can do first. A proper inspection is always needed to be sure."
            />
            <Stagger className="symptom-grid">
              {service.symptoms.map((x) => (
                <StaggerItem key={x.symptom}>
                  <article className="symptom">
                    <h3>{x.symptom}</h3>
                    <p><strong>Possible causes:</strong> {x.causes}</p>
                    <p className="symptom__next"><strong>What to do first:</strong> {x.next}</p>
                  </article>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {/* WHAT WE CHECK + BEFORE WE ARRIVE */}
      {service.checks && (
        <section className="section section--soft" aria-labelledby="checks-title">
          <div className="container checklists">
            <Reveal className="checklist">
              <span className="checklist__icon"><Search size={24} aria-hidden="true" /></span>
              <h2 id="checks-title" className="checklist__title">What our technician checks</h2>
              <ul>
                {service.checks.map((c) => <li key={c}><CheckCircle2 size={18} aria-hidden="true" />{c}</li>)}
              </ul>
            </Reveal>
            <Reveal className="checklist" x={24} y={0}>
              <span className="checklist__icon"><ClipboardList size={24} aria-hidden="true" /></span>
              <h2 className="checklist__title">Before we arrive</h2>
              <ul>
                {service.prepare.map((c) => <li key={c}><CheckCircle2 size={18} aria-hidden="true" />{c}</li>)}
              </ul>
              <p className="checklist__note">Want the full picture? See <Link to="/how-it-works">how a Leomi visit works</Link> and <Link to="/pricing-and-quotes">how we quote</Link>.</p>
            </Reveal>
          </div>
        </section>
      )}

      {/* PROCESS */}
      <section className="section" aria-labelledby="process-title">
        <div className="container">
          <SectionHeading
            id="process-title"
            eyebrow="The Repair Process"
            title="What the repair involves"
            text="A straightforward process designed to keep you informed at every stage."
          />
          <Reveal><Slider label="Repair process" breakpoint="md" trackClassName="steps">
            {service.process.map((s, i) => (
              <article key={s.title} className="step">
                <span className="step__number">0{i + 1}</span>
                <span className="step__icon">{(() => { const I = getIcon(service.icon); return <I size={30} strokeWidth={1.7} aria-hidden="true" /> })()}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </Slider></Reveal>
        </div>
      </section>


      {/* CARE + STOP IF + REPAIR OR REPLACE */}
      {service.care && (
        <section className="section section--soft" aria-labelledby="care-title">
          <div className="container">
            <SectionHeading
              id="care-title"
              eyebrow="Care and Safety"
              title={`Looking after your ${service.short.toLowerCase()}`}
              text="Simple habits that help your appliance last longer, and the warning signs that mean you should stop and call."
            />
            <div className="care-split">
              <Reveal className="care-box">
                <span className="checklist__icon"><Sparkles size={24} aria-hidden="true" /></span>
                <h3>Everyday care tips</h3>
                <ul>
                  {service.care.map((c) => <li key={c}><CheckCircle2 size={18} aria-hidden="true" />{c}</li>)}
                </ul>
              </Reveal>
              <Reveal className="care-box care-box--warn" x={24} y={0}>
                <span className="checklist__icon checklist__icon--warn"><OctagonAlert size={24} aria-hidden="true" /></span>
                <h3>Stop using it and call us if</h3>
                <ul>
                  {service.stopIf.map((c) => <li key={c}><AlertTriangle size={18} aria-hidden="true" />{c}</li>)}
                </ul>
              </Reveal>
            </div>
            <Reveal className="repair-replace">
              <span className="checklist__icon"><Scale size={24} aria-hidden="true" /></span>
              <div>
                <h3>Repair or replace?</h3>
                <p>{service.repairOrReplace}</p>
                <p className="inline-links">More general advice in our <Link to="/care-guide">appliance care guide</Link>.</p>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* WHY */}
      <section className="section section--navy" aria-labelledby="why-title">
        <div className="container">
          <SectionHeading id="why-title" light eyebrow="Why Choose Leomi" title="Care you can count on" text="The same standards apply to every appliance we repair." />
          <Reveal><Slider label="Why choose Leomi" breakpoint="md" trackClassName="feature-grid feature-grid--four">
            {WHY_CHOOSE.map((w) => {
              const Icon = getIcon(w.icon)
              return (
                <article key={w.title} className="feature-card feature-card--dark">
                  <span className="feature-card__icon"><Icon size={24} strokeWidth={1.9} aria-hidden="true" /></span>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </article>
              )
            })}
          </Slider></Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" aria-labelledby="sfaq-title">
        <div className="container container--narrow">
          <SectionHeading id="sfaq-title" eyebrow="Frequently Asked Questions" title={`${service.short}: your questions answered`} />
          <Reveal>
            <FAQAccordion items={service.faqs} defaultOpen={0} />
          </Reveal>
        </div>
      </section>

      {/* RELATED */}
      <section className="section section--soft" aria-labelledby="related-title">
        <div className="container">
          <SectionHeading id="related-title" eyebrow="Related Services" title="Other appliances we look after" />
          <Stagger className="related-grid">
            {related.map((r) => (
              <StaggerItem key={r.slug}><ServiceCard service={r} /></StaggerItem>
            ))}
          </Stagger>
          <Reveal className="section__action">
            <Button to="/services" variant="secondary" iconRight={ArrowRight}>View All Services</Button>
          </Reveal>
        </div>
      </section>

      <CTASection
        title={`Need ${service.whatsappLabel.replace(' repair or maintenance', ' help').replace(' repair', ' help')}?`}
        text={`Tell us what is going wrong and where you are. ${SITE.shortName} will take it from there.`}
        whatsappMessage={message}
        bookTo={`/contact?service=${service.contactValue}`}
      />
    </>
  )
}
