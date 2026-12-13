import { Link } from 'react-router-dom'
import { CalendarCheck, Camera, ClipboardList, Search } from 'lucide-react'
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

const BRANDS = ['LG', 'Samsung', 'Hisense', 'Ramtons', 'Von', 'Mika', 'Bosch']

// Where the model sticker is usually found. General guidance; exact position varies by model.
const MODEL_LOCATIONS = {
  'refrigerator-repair': 'Usually on a sticker inside the fridge compartment, on a side wall or near the top, or on the back of the unit.',
  'washing-machine-repair': 'Often on the door frame, the back panel or just inside the door opening.',
  'air-conditioner-repair': 'On a label on the side of the indoor unit, behind the front panel, and on the outdoor unit.',
  'microwave-repair': 'Usually on the back panel, inside the door frame or on the side of the cabinet.',
  'oven-cooktop-repair': 'On the door frame, inside the oven cavity edge, under the hob or on the back of the appliance.',
}

const TIPS = [
  { icon: Camera, title: 'Photograph the label', text: 'A clear photo of the model sticker is the fastest way to confirm we can help and prepare for the right parts.' },
  { icon: ClipboardList, title: 'Note the symptoms', text: 'Tell us what the appliance does, when it started, and any error code on the display.' },
  { icon: Search, title: 'Ask us first', text: 'Not sure we cover your brand? Message the brand and the fault and we will tell you honestly.' },
]

export default function Brands() {
  return (
    <>
      <Seo
        title="Appliance Brands We Repair in Kenya"
        description="Leomi repairs the appliance brands most common in Kenyan homes, including LG, Samsung, Hisense, Ramtons, Von, Mika and Bosch. Find out how to check your model and ask us about yours."
        path="/brands"
      />
      <PageHero
        eyebrow="Brands"
        title="The brands we repair"
        text="We work on the brands most common in Kenyan homes. Here is what we repair, how to find your model number and what to do if you do not see your brand."
        breadcrumbs={[{ label: 'Brands We Repair' }]}
        image={IMAGES.laundryPair}
        imageAlt="Washing machine and dryer side by side in a home laundry room"
        imagePosition="50% 50%"
      >
        <Button to="/contact" size="lg" icon={CalendarCheck}>Book a Repair</Button>
        <WhatsAppButton size="lg" message="Hello Leomi, can you repair my appliance? Brand and model: " />
      </PageHero>

      <section className="section" aria-labelledby="brands-title">
        <div className="container">
          <SectionHeading id="brands-title" eyebrow="Brands we work on" title="Brands most common in Kenyan homes" text="These are the brands we see and repair most often." />
          <Reveal>
            <ul className="pill-row" aria-label="Brands we repair">
              {BRANDS.map((b) => <li key={b}>{b}</li>)}
            </ul>
          </Reveal>
          <p className="section-heading__text" style={{ textAlign: 'center', maxWidth: 680, margin: '28px auto 0' }}>
            Do not see your brand? Many other makes use similar parts and designs. Send us the brand, model and fault and we will confirm whether we can help before you book.
          </p>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="what-title">
        <div className="container">
          <SectionHeading id="what-title" eyebrow="By appliance" title="What we repair, and where to find the model number" text="The model number helps us diagnose faster and prepare for the right parts." />
          <Stagger className="info-grid">
            {SERVICES.map((s) => {
              const Icon = getIcon(s.icon)
              return (
                <StaggerItem key={s.slug}>
                  <article className="info-card">
                    <span className="checklist__icon"><Icon size={24} aria-hidden="true" /></span>
                    <h3>{s.name}</h3>
                    <p>{s.summary}</p>
                    <p><strong>Where to find the model number:</strong> {MODEL_LOCATIONS[s.slug]}</p>
                    <p><Link to={s.path} className="resource__link">View this service</Link></p>
                  </article>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </section>

      <section className="section" aria-labelledby="tips-title">
        <div className="container">
          <SectionHeading id="tips-title" eyebrow="Before you message us" title="Three things that help us help you" />
          <Stagger className="info-grid info-grid--three">
            {TIPS.map(({ icon: Icon, title, text }) => (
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

      <CTASection title="Tell us your brand and the fault." text="Send the brand, model and a photo or video if you can. We will tell you honestly whether we can help." whatsappMessage="Hello Leomi, can you repair my appliance? Brand and model: " />
    </>
  )
}
