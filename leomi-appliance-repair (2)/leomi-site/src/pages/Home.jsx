import { ArrowRight, Power, Snowflake, CalendarCheck, CheckCircle2, Award, ClipboardCheck, MapPin, MessageCircle, MessageSquareText, Quote, Star, ShieldCheck, Wrench } from 'lucide-react'
import Seo from '../components/Seo'
import Button from '../components/Button'
import WhatsAppButton from '../components/WhatsAppButton'
import ServiceCard from '../components/ServiceCard'
import ContactSection from '../components/ContactSection'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal'
import Slider from '../components/Slider'
import StatsCounter from '../components/StatsCounter'
import FeedbackForm from '../components/FeedbackForm'
import HeroSlideshow from '../components/HeroSlideshow'
import CountUp from '../components/CountUp'
import FaultTabs from '../components/FaultTabs'
import FAQAccordion from '../components/FAQAccordion'
import ResourceLinks from '../components/ResourceLinks'
import { FAQS } from '../data/faqs'
import { getIcon } from '../components/icons'
import { IMAGES } from '../assets/images'
import { SERVICES, WHY_CHOOSE, HOW_IT_WORKS } from '../data/services'
import { SERVICE_AREAS, SITE, TESTIMONIALS, whatsappLink } from '../config/site'

const BRANDS = ['LG', 'Samsung', 'Hisense', 'Ramtons', 'Von', 'Mika', 'Bosch']

const HERO_FACTS = [
  { icon: ClipboardCheck, text: 'Clear quote before any work begins' },
  { icon: Award, text: '7 years in the appliance repair business' },
  { icon: MapPin, text: 'Nairobi and Kiambu County' },
]

// Lead with the technician portrait, then show actual repair work with links to relevant services.
const HERO_SLIDES = [
  {
    src: IMAGES.technician,
    alt: 'Leomi appliance repair technician in navy overalls and a blue hard hat, standing beside a washing machine and refrigerator',
  },
  {
    src: IMAGES.workFridge,
    alt: 'Leomi technician inspecting the inside of a refrigerator during a repair visit',
    position: '30% 30%',
    label: 'Refrigerator Repair',
    icon: 'Refrigerator',
    to: '/services/refrigerator-repair',
  },
  {
    src: IMAGES.workRefrigerant,
    alt: 'Leomi technician using gauges and a vacuum pump to recharge a refrigerator cooling system',
    position: '62% 55%',
    label: 'Refrigerator Repair',
    icon: 'Refrigerator',
    to: '/services/refrigerator-repair',
  },
  {
    src: IMAGES.workWasher,
    alt: 'Washing machine opened for inspection during a Leomi repair',
    position: '50% 45%',
    label: 'Washing Machine Repair',
    icon: 'WashingMachine',
    to: '/services/washing-machine-repair',
  },
  {
    src: IMAGES.workCooker,
    alt: 'Cooker opened for repair, with the hob lifted and oven door open',
    position: '50% 40%',
    label: 'Oven & Cooktop Repair',
    icon: 'CookingPot',
    to: '/services/oven-cooktop-repair',
  },
  {
    src: IMAGES.workMicrowave,
    alt: 'Microwave oven opened on a counter for a repair',
    position: '45% 55%',
    label: 'Microwave Repair',
    icon: 'Microwave',
    to: '/services/microwave-repair',
  },
]

export default function Home() {
  return (
    <>
      <Seo
        description="Professional appliance repair in Nairobi and Kiambu: fridges, washing machines, air conditioners, microwaves, ovens and cooktops. Call or WhatsApp 0796 844 777."
        path="/"
      />

      {/* 2. HERO */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__disc" aria-hidden="true" />
        <div className="container hero__grid">
          <div className="hero__content">
            <p className="hero__eyebrow">Leomi Appliances · Nairobi &amp; Kiambu</p>
            <h1 id="hero-title" className="hero__title">
              {'Expert Appliance Repair Services'.split(' ').map((w, i) => (
                <span key={w + i} className="hero__word" style={{ '--i': i }}>{w}&nbsp;</span>
              ))}
              <span className="hero__accent">
                {'You Can Trust.'.split(' ').map((w, i) => (
                  <span key={w} className="hero__word" style={{ '--i': i + 4 }}>{w}&nbsp;</span>
                ))}
              </span>
            </h1>
            <p className="hero__text">
              Reliable, professional and affordable appliance repair services to keep your home running smoothly.
            </p>
            <div className="hero__actions">
              <Button href="#book" size="lg" icon={CalendarCheck}>Book a Repair</Button>
              <WhatsAppButton size="lg" message="Hello Leomi, I would like to book an appliance repair. Please assist me.">
                Chat With Us on WhatsApp
              </WhatsAppButton>
            </div>
            <dl className="hero__stats">
              <div><dt>Years in repair</dt><dd><CountUp to={7} suffix="+" /></dd></div>
              <div><dt>Appliance types</dt><dd><CountUp to={SERVICES.length} /></dd></div>
              <div><dt>Quote first</dt><dd>Always</dd></div>
            </dl>
          </div>

          <div className="hero__media">
            <div className="hero__stage">
              <span className="orbit orbit--a" aria-hidden="true" />
              <span className="orbit orbit--b" aria-hidden="true" />
              <div className="hero__photo">
                <HeroSlideshow slides={HERO_SLIDES} />
              </div>
              <div className="float-card float-card--brand" aria-hidden="true">
                <span className="float-card__dot"><Wrench size={18} /></span>
                <span><strong>Leomi Appliances</strong><small>{SITE.tagline}</small></span>
              </div>
              <span className="float-tile float-tile--gold" aria-hidden="true"><Power size={26} /></span>
              <span className="float-tile float-tile--white" aria-hidden="true"><Snowflake size={24} /></span>
              <span className="float-tile float-tile--white2" aria-hidden="true"><ShieldCheck size={24} /></span>
              <div className="float-chip" aria-hidden="true"><MapPin size={15} /> Nairobi and Kiambu County</div>
            </div>
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section className="brands" aria-label="Brands we repair">
        <p className="brands__label">Brands most common in Kenyan homes that we repair</p>
        <div className="marquee">
          <div className="marquee__track">
            {[0, 1].map((n) => (
              <ul className="marquee__group" key={n} aria-hidden={n === 1 ? 'true' : undefined}>
                {BRANDS.map((b) => <li key={b} className="brand-pill">{b}</li>)}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SERVICES */}
      <section className="section" id="services" aria-labelledby="services-title">
        <div className="container">
          <Reveal className="section-heading section-heading--center">
            <h2 id="services-title" className="section-heading__title">Our repair services</h2>
            <p className="section-heading__text">
              Every job starts with a straight answer: what is wrong, what it will cost and what happens next.
            </p>
          </Reveal>
          <Reveal><Slider label="Repair services" breakpoint="sm" trackClassName="services-grid" autoplay={5500}>
            {SERVICES.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
            <a className="service-card service-card--help" href={whatsappLink('Hello Leomi, I have an appliance that is not listed on your website. Can you help? ')} target="_blank" rel="noopener noreferrer">
              <span className="service-card__body">
                <span className="service-card__help-icon"><MessageCircle size={26} aria-hidden="true" /></span>
                <span className="service-card__title">Another appliance?</span>
                <span className="service-card__text">Not sure we cover it? Message us the brand and the fault and we will tell you honestly whether we can help.</span>
                <span className="service-card__link">Ask on WhatsApp <ArrowRight size={18} aria-hidden="true" /></span>
              </span>
            </a>
          </Slider></Reveal>
          <div className="section__action">
            <Button to="/services" variant="secondary" iconRight={ArrowRight}>Explore All Services</Button>
          </div>
        </div>
      </section>

      {/* COMMON FAULTS */}
      <section className="section section--soft" aria-labelledby="faults-title">
        <div className="container">
          <Reveal className="section-heading section-heading--center">
            <p className="eyebrow">Common faults</p>
            <h2 id="faults-title" className="section-heading__title">What is your appliance doing?</h2>
            <p className="section-heading__text">Pick your appliance to see the problems we fix most often, and what to do while you wait for a technician.</p>
          </Reveal>
          <Reveal><FaultTabs /></Reveal>
        </div>
      </section>

      {/* 4. WHY CHOOSE */}
      <section className="section" aria-labelledby="why-title">
        <div className="container why">
          <Reveal className="why__intro">
            <h2 id="why-title" className="section-heading__title">Why choose Leomi Appliances</h2>
            <p className="section-heading__text">
              Reliability is the appointment we keep and the quote we explain before we start.
            </p>
            <Button to="/contact" icon={CalendarCheck}>Book a Repair</Button>
          </Reveal>
          <Reveal><Slider label="Why choose Leomi" breakpoint="md" trackClassName="why__grid">
            {WHY_CHOOSE.map((w) => {
              const Icon = getIcon(w.icon)
              return (
                <article key={w.title} className="why__item">
                  <span className="why__icon"><Icon size={24} strokeWidth={1.9} aria-hidden="true" /></span>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </article>
              )
            })}
          </Slider></Reveal>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <Reveal className="section-heading section-heading--center">
            <h2 id="how-title" className="section-heading__title">How our service works</h2>
            <p className="section-heading__text">Four simple steps from first message to a working appliance.</p>
          </Reveal>
          <Stagger as="ol" className="process">
            {HOW_IT_WORKS.map((s, i) => {
              const Icon = getIcon(s.icon)
              return (
                <StaggerItem as="li" key={s.title} className="process__step">
                  <span className="process__icon">
                    <Icon size={26} strokeWidth={1.8} aria-hidden="true" />
                    <span className="process__num" aria-hidden="true">{i + 1}</span>
                  </span>
                  <div className="process__body">
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </section>

      {/* STATS: verified figures only (see src/data/stats.js) */}
      <section className="section section--soft stats-band" aria-labelledby="stats-title">
        <div className="container">
          <Reveal className="section-heading section-heading--center">
            <h2 id="stats-title" className="section-heading__title">Leomi Appliances at a glance</h2>
            <p className="section-heading__text">The facts that matter when you are choosing who to let into your home.</p>
          </Reveal>
          <StatsCounter />
          <div className="section__action stats-band__actions">
            <Button to="/contact" icon={MessageSquareText}>Make an Enquiry</Button>
            <WhatsAppButton>Chat With Us</WhatsAppButton>
          </div>
        </div>
      </section>

      {/* 6. ABOUT */}
      <section className="section section--navy about" id="about" aria-labelledby="about-title">
        <div className="container about__grid">
          <Reveal as="figure" x={-28} y={0} className="about__figure">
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
            <figcaption><Wrench size={16} aria-hidden="true" /> The Leomi technician</figcaption>
          </Reveal>
          <Reveal x={28} y={0} className="about__content">
            <h2 id="about-title" className="section-heading__title section-heading__title--light">About Leomi Appliances</h2>
            <p className="lead-text lead-text--light">
              Leomi Appliances Solutions is a home appliance repair team, and we have been in the business for 7 years. We repair and maintain the appliances that keep Kenyan households running, and we serve customers across Nairobi and Kiambu.
            </p>
            <p className="lead-text lead-text--light">
              Our focus is simple: find out what is really wrong, tell you honestly what it will take to fix, and do the job properly.
            </p>
            <ul className="about__points">
              <li><Wrench size={20} aria-hidden="true" /> Five appliance categories, from fridges to cooktops</li>
              <li><ClipboardCheck size={20} aria-hidden="true" /> Diagnosis and a clear price before repair starts</li>
              <li><ShieldCheck size={20} aria-hidden="true" /> Every repair tested before we leave</li>
            </ul>
            <div className="about__actions">
              <Button to="/about" iconRight={ArrowRight}>More About Us</Button>
              <WhatsAppButton />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      {TESTIMONIALS.length > 0 ? (
        <section className="section" aria-labelledby="reviews-title">
          <div className="container">
            <Reveal className="section-heading section-heading--center">
              <h2 id="reviews-title" className="section-heading__title">What customers say</h2>
            </Reveal>
            <Reveal><Slider label="Customer reviews" breakpoint="md" trackClassName="reviews" autoplay={6500}>
              {TESTIMONIALS.map((t) => (
                <figure key={t.name} className="review">
                  <Quote className="review__quote" size={28} aria-hidden="true" />
                  <blockquote>{t.quote}</blockquote>
                  <figcaption>
                    <span className="review__avatar" aria-hidden="true">{t.name.charAt(0)}</span>
                    <span><strong>{t.name}</strong><small>{t.place}</small></span>
                  </figcaption>
                </figure>
              ))}
            </Slider></Reveal>
          </div>
        </section>
      ) : (
        <section className="section feedback" aria-labelledby="feedback-title">
          <div className="container feedback__grid">
            <Reveal className="feedback__intro">
              <span className="feedback__icon"><MessageSquareText size={28} aria-hidden="true" /></span>
              <h2 id="feedback-title" className="section-heading__title">Used our service? Tell us how it went</h2>
              <p className="section-heading__text">
                Honest feedback from real customers helps us improve and helps other homeowners choose with confidence. We only show a review once the customer has agreed to it.
              </p>
              <div className="feedback__actions">
                {SITE.googleReviewUrl && <Button href={SITE.googleReviewUrl} external variant="secondary" icon={Star}>Review Us on Google</Button>}
                <WhatsAppButton message="Hello Leomi, I would like to share feedback about my appliance repair: ">Prefer WhatsApp?</WhatsAppButton>
              </div>
            </Reveal>
            <Reveal className="form-card feedback__form"><FeedbackForm /></Reveal>
          </div>
        </section>
      )}

      {/* 8. SERVICE AREAS */}
      <section className="section section--soft" aria-labelledby="areas-title">
        <div className="container areas">
          <Reveal x={-24} y={0} className="areas__content">
            <h2 id="areas-title" className="section-heading__title">Where we repair appliances</h2>
            <p className="section-heading__text">
              We come to homes across Nairobi and Kiambu County. We confirm coverage for your exact location before booking a visit.
            </p>
            <ul className="areas__chips" aria-label="Main areas we serve">
              {SERVICE_AREAS.map((a) => (
                <li key={a.name}>
                  <MapPin size={15} aria-hidden="true" /> {a.name}
                </li>
              ))}
            </ul>
            <div className="areas__actions">
              <Button to="/service-areas" variant="secondary" iconRight={ArrowRight}>See all areas</Button>
              <WhatsAppButton message="Hello Leomi, do you cover my area? My location is: ">Check my area</WhatsAppButton>
            </div>
          </Reveal>
          <Reveal x={24} y={0} className="areas__map areas__photo">
            <img src={IMAGES.tools} alt="Technician's tools laid out ready for a home visit" loading="lazy" decoding="async" />
            <div className="areas__photo-note">
              <Wrench size={18} aria-hidden="true" />
              <span><strong>We come to you</strong><small>Tell us your area and we will confirm the visit before you commit.</small></span>
            </div>
          </Reveal>
        </div>
      </section>

      <ResourceLinks />

      {/* FAQ PREVIEW */}
      <section className="section" aria-labelledby="home-faq-title">
        <div className="container faq-preview">
          <Reveal className="faq-preview__intro">
            <p className="eyebrow">Quick answers</p>
            <h2 id="home-faq-title" className="section-heading__title">Questions people ask before they book</h2>
            <p className="section-heading__text">Straight answers on coverage, brands, quotes and how a visit works.</p>
            <Button to="/faqs" variant="secondary" iconRight={ArrowRight}>View all FAQs</Button>
          </Reveal>
          <Reveal><FAQAccordion items={FAQS.slice(0, 5)} defaultOpen={0} /></Reveal>
        </div>
      </section>

      {/* 9. CONTACT + BOOKING */}
      <ContactSection />
    </>
  )
}
