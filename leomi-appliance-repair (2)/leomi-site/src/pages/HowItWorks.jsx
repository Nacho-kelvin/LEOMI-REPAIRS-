import { Link } from 'react-router-dom'
import { CalendarCheck, Camera, ClipboardList, Clock, FileText, Package, Siren, Truck } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Button from '../components/Button'
import WhatsAppButton from '../components/WhatsAppButton'
import SectionHeading from '../components/SectionHeading'
import FAQAccordion from '../components/FAQAccordion'
import CTASection from '../components/CTASection'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal'
import { IMAGES } from '../assets/images'
import { SITE } from '../config/site'

const STEPS = [
  {
    title: 'Tell us what is happening',
    text: 'Call, WhatsApp or fill in the request form. The more we know, the better we can prepare.',
    points: ['The appliance, brand and model if you have it', 'What it is doing, and since when', 'Any error code on the display', 'Your area, so we can confirm we cover you', 'A photo or short video if you can send one'],
  },
  {
    title: 'We confirm and book your visit',
    text: 'We reply to confirm that your area is within our coverage and agree a visit time that suits you. We work Monday to Saturday, with Sunday kept for emergency call-outs.',
    points: ['You choose a convenient time', 'We tell you what to expect before we arrive', 'You can ask us anything before the visit'],
  },
  {
    title: 'Inspection and diagnosis',
    text: 'At your home, the technician inspects the appliance, finds the real cause of the fault and explains it to you in plain language. Nothing is repaired yet.',
    points: ['Checks matched to the appliance and the symptoms', 'A clear explanation of what is wrong', 'Honest advice if repair is not the best option'],
  },
  {
    title: 'A clear quote before work begins',
    text: 'After the diagnosis you get a clear price for the repair, including any part that is needed. The decision is yours. If you decide not to go ahead, there is no pressure.',
    points: ['Price explained before any work starts', 'Parts, where needed, included in the quote', 'You approve the repair before we begin'],
  },
  {
    title: 'Repair and testing',
    text: 'Once you approve, we carry out the repair and test the appliance before we leave. Where we can, we complete the job during the visit.',
    points: ['Repair carried out as agreed', 'Appliance tested while we are with you', 'Simple care advice so the fault does not return'],
  },
  {
    title: 'If a part has to be ordered',
    text: 'Some faults need a part that we do not have with us. If that happens, we explain which part is needed, agree the next steps with you and arrange a time to come back and finish the job.',
    points: ['You know what is needed and why', 'We agree a return visit with you', 'The appliance is tested once the part is fitted'],
  },
]

const PREP = [
  { icon: Camera, title: 'Send a photo or video', text: 'A short clip of the noise, the leak or the error on the display often tells us half the story before we arrive.' },
  { icon: ClipboardList, title: 'Note the model details', text: 'The brand and model number are usually on a sticker. See our brands page for where to find it on each appliance.' },
  { icon: Truck, title: 'Clear the way', text: 'Make sure the technician can reach the appliance, and for gas or water appliances, the supply valve or tap.' },
  { icon: Package, title: 'Empty the appliance if you can', text: 'Take food out of an oven or microwave and, if safe, clothes out of a washing machine. For fridges, keep food cold in a cool box.' },
]

const FAQ = [
  { q: 'How soon can a technician come?', a: 'It depends on the day and where you are. Tell us the appliance and your area when you contact us and we will give you the earliest time we can offer.' },
  { q: 'Do you charge just for coming to look?', a: 'We explain how our quotes work on our pricing page. In short, you will always know the cost of the repair before work starts. Ask us when you book if you want to confirm the details for your case.' },
  { q: 'Do I need to be at home during the visit?', a: 'It is best if you or someone you trust is there, so the technician can show you the fault and agree the repair with you before it begins.' },
  { q: 'What if the appliance cannot be repaired?', a: 'We will tell you honestly. If repair does not make sense, we explain why so you can decide what to do next.' },
  { q: 'Can you work on Sundays?', a: 'Sundays are kept for emergency call-outs. Contact us and tell us what the emergency is, and we will do our best to help.' },
  { q: 'Can I book for someone else, for example a family member?', a: 'Yes. Give us their contact details and the location, and tell us the best time to reach them.' },
]

export default function HowItWorks() {
  return (
    <>
      <Seo
        title="How Our Appliance Repair Service Works"
        description="From first message to a tested appliance: how a Leomi repair visit works, what to prepare, how quotes and parts are handled, and what happens on emergency call-outs."
        path="/how-it-works"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'HowTo',
          name: 'How a Leomi appliance repair visit works',
          step: STEPS.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.text })),
        }}
      />
      <PageHero
        eyebrow="How It Works"
        title="From first message to a working appliance"
        text="No guesswork and no surprises. Here is exactly what happens when you book a Leomi technician, and how you can help the visit go smoothly."
        breadcrumbs={[{ label: 'How It Works' }]}
        image={IMAGES.tools}
        imageAlt="Repair tools laid out on a workbench"
        imagePosition="50% 55%"
      >
        <Button to="/contact" size="lg" icon={CalendarCheck}>Book a Repair</Button>
        <WhatsAppButton size="lg" />
      </PageHero>

      <section className="section" aria-labelledby="steps-title">
        <div className="container">
          <SectionHeading id="steps-title" eyebrow="The process" title="Six clear stages" text="Every repair follows the same honest sequence, whatever the appliance." />
          <ol className="long-steps">
            {STEPS.map((s) => (
              <Reveal as="li" key={s.title} className="long-step">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="prep-title">
        <div className="container">
          <SectionHeading id="prep-title" eyebrow="Getting ready" title="How to help your visit go smoothly" text="A few minutes of preparation can save time on the day." />
          <Stagger className="info-grid">
            {PREP.map(({ icon: Icon, title, text }) => (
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

      <section className="section" aria-labelledby="hours-title">
        <div className="container">
          <SectionHeading id="hours-title" eyebrow="Availability" title="When we work, and emergencies" text="Planned visits are booked around you. Urgent faults are treated seriously." />
          <div className="info-grid">
            <Reveal className="info-card">
              <span className="checklist__icon"><Clock size={24} aria-hidden="true" /></span>
              <h3>Opening hours</h3>
              {SITE.hours.map((h) => <p key={h.days}><strong>{h.days}:</strong> {h.time}</p>)}
            </Reveal>
            <Reveal className="info-card" x={24} y={0}>
              <span className="checklist__icon"><Siren size={24} aria-hidden="true" /></span>
              <h3>Emergency call-outs</h3>
              <p>If a fault is urgent, for example a fridge full of food that has stopped cooling or a leak, say so when you contact us. If there is a gas smell, a burning smell or sparks, switch off at the source, make the area safe and contact the relevant emergency service first.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="hfaq-title">
        <div className="container container--narrow">
          <SectionHeading id="hfaq-title" eyebrow="Good to know" title="Questions about the visit" />
          <Reveal><FAQAccordion items={FAQ} defaultOpen={0} /></Reveal>
          <p className="inline-links" style={{ textAlign: 'center', marginTop: 24 }}>
            More answers on our <Link to="/faqs">FAQ page</Link>, or see <Link to="/pricing-and-quotes">how pricing works</Link>.
          </p>
        </div>
      </section>

      <CTASection title="Ready to book your repair visit?" text="Tell us the appliance, what it is doing and where you are. We will confirm a time with you." />
    </>
  )
}
