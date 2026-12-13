import { Link } from 'react-router-dom'
import { CalendarCheck, FileText, HandCoins, Handshake, Hammer, Package, Scale, Search } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Button from '../components/Button'
import WhatsAppButton from '../components/WhatsAppButton'
import SectionHeading from '../components/SectionHeading'
import FAQAccordion from '../components/FAQAccordion'
import CTASection from '../components/CTASection'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal'
import { IMAGES } from '../assets/images'

const PRINCIPLES = [
  { icon: Search, title: 'Diagnose first', text: 'We find out what is actually wrong before we talk about money, so the price is for the real fault, not a guess.' },
  { icon: FileText, title: 'Clear quote before work', text: 'You are told the price of the repair, including any part that is needed, before we start anything.' },
  { icon: Handshake, title: 'Your decision', text: 'You approve the repair, or you decline it. We explain your options and leave the choice with you.' },
  { icon: Scale, title: 'Honest advice', text: 'If a repair does not make financial sense, we say so rather than sell you work you do not need.' },
]

const FACTORS = [
  { icon: Hammer, title: 'The type of appliance', text: 'A microwave, a fridge and an air conditioner have very different parts and labour, so the cost of a repair differs between them.' },
  { icon: Search, title: 'The fault itself', text: 'A blocked drain or a worn seal is a different job from a failed compressor or control board.' },
  { icon: Package, title: 'Parts needed', text: 'Some repairs need no parts. Others need a part that must be sourced for your brand and model, which affects the price and the time.' },
  { icon: HandCoins, title: 'Access and complexity', text: 'A wall-mounted outdoor AC unit or a built-in oven can take longer to reach and work on than a free-standing appliance.' },
]

const REPAIR_VS_REPLACE = [
  { title: 'Repair usually makes sense when', points: ['The fault is a single part, such as a seal, pump, thermostat, ignitor or door switch', 'The appliance is otherwise in good condition', 'The repair costs well below the price of a comparable new appliance'] },
  { title: 'Replacing may be worth considering when', points: ['The appliance is very old and has needed repeated repairs', 'A major component such as a compressor or drum bearing has failed on a low-value unit', 'The repair would cost close to the price of a new appliance'] },
]

const FAQ = [
  { q: 'Can you give me a price over the phone?', a: 'For most faults we cannot give a fair price without looking at the appliance, because the same symptom can have several causes. We can usually tell you what to expect once you have described the fault and sent photos or a video, but the firm quote comes after inspection.' },
  { q: 'Do I pay if I decide not to go ahead with the repair?', a: 'Ask us about this when you book so you know exactly how it applies to your visit. We would rather be upfront about it before you commit than surprise you afterwards.' },
  { q: 'Is the quote the final price?', a: 'The quote covers the repair as we have described it. If we discover something unexpected while working, we stop and talk to you before doing anything beyond what you approved.' },
  { q: 'How can I pay?', a: 'Contact us when you book and we will confirm the available payment options with you.' },
  { q: 'Will you tell me if a cheaper option exists?', a: 'Yes. Where there is a simpler or more economical way to solve the problem, we will tell you about it.' },
  { q: 'Do you charge for sending photos or answering questions?', a: 'No. Sending photos, videos and questions on WhatsApp or the contact form is part of how we help you decide.' },
]

export default function Pricing() {
  return (
    <>
      <Seo
        title="Pricing & Quotes for Appliance Repair"
        description="How Leomi quotes appliance repairs: diagnosis first, a clear price before any work starts, and honest advice on repair versus replacement. No hidden surprises."
        path="/pricing-and-quotes"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }}
      />
      <PageHero
        eyebrow="Pricing and quotes"
        title="Clear prices before any work begins"
        text="We do not guess and we do not surprise. Here is how our quotes work, what affects the cost of a repair and how to decide between repairing and replacing."
        breadcrumbs={[{ label: 'Pricing & Quotes' }]}
        image={IMAGES.heroKitchen}
        imageAlt="Modern kitchen with a built-in oven and appliances"
        imagePosition="30% 50%"
      >
        <Button to="/contact" size="lg" icon={CalendarCheck}>Request a Quote</Button>
        <WhatsAppButton size="lg" message="Hello Leomi, I would like a quote for an appliance repair. " />
      </PageHero>

      <section className="section" aria-labelledby="principles-title">
        <div className="container">
          <SectionHeading id="principles-title" eyebrow="Our approach" title="How we quote" text="Four simple principles that apply to every job." />
          <Stagger className="info-grid">
            {PRINCIPLES.map(({ icon: Icon, title, text }) => (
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

      <section className="section section--soft" aria-labelledby="factors-title">
        <div className="container">
          <SectionHeading id="factors-title" eyebrow="What affects the cost" title="Why repair prices differ" text="We do not publish a fixed price list because no two faults are the same. These are the things that make the difference." />
          <Stagger className="info-grid">
            {FACTORS.map(({ icon: Icon, title, text }) => (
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

      <section className="section" aria-labelledby="rr-title">
        <div className="container">
          <SectionHeading id="rr-title" eyebrow="Repair or replace?" title="A fair way to decide" text="Not every appliance should be repaired, and we will tell you when we think it should not be." />
          <div className="info-grid">
            {REPAIR_VS_REPLACE.map((b) => (
              <Reveal key={b.title} className="info-card">
                <h3>{b.title}</h3>
                <ul>{b.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </Reveal>
            ))}
          </div>
          <p className="inline-links" style={{ textAlign: 'center', marginTop: 24 }}>
            See how a visit works on our <Link to="/how-it-works">How It Works</Link> page.
          </p>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="pfaq-title">
        <div className="container container--narrow">
          <SectionHeading id="pfaq-title" eyebrow="Pricing questions" title="What people ask about cost" />
          <Reveal><FAQAccordion items={FAQ} defaultOpen={0} /></Reveal>
        </div>
      </section>

      <CTASection title="Want a quote for your appliance?" text="Describe the fault and send a photo or video if you can. We will tell you what happens next." whatsappMessage="Hello Leomi, I would like a quote for an appliance repair. " />
    </>
  )
}
