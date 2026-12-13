import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import FAQAccordion from '../components/FAQAccordion'
import CTASection from '../components/CTASection'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import { FAQS } from '../data/faqs'
import { SERVICES } from '../data/services'
import { whatsappLink } from '../config/site'

export default function FAQs() {
  return (
    <>
      <Seo
        title="Appliance Repair FAQs"
        description="Answers about Leomi appliance repair: areas covered, booking a technician, quotations, WhatsApp requests, replacement parts and maintenance."
        path="/faqs"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }}
      />
      <PageHero
        eyebrow="FAQs"
        title="Questions? We have answers."
        text="Everything you may want to know before booking a Leomi technician. If something is missing, just ask."
        breadcrumbs={[{ label: 'FAQs' }]}
      />

      <section className="section" aria-label="Frequently asked questions">
        <div className="container faq-layout">
          <Reveal className="faq-layout__main">
            <h2 className="sr-only">Common questions about appliance repair</h2>
            <FAQAccordion items={FAQS} defaultOpen={0} />
          </Reveal>
          <Reveal className="faq-layout__aside" x={24} y={0}>
            <aside className="aside-card">
              <h2>Still have a question?</h2>
              <p>Message us on WhatsApp or call and we will gladly help.</p>
              <Button href={whatsappLink('Hello Leomi, I have a question about appliance repair.')} external icon={MessageCircle} full>
                Ask on WhatsApp
              </Button>
            </aside>
            <aside className="aside-card aside-card--plain">
              <h2>Service-specific answers</h2>
              <ul className="link-list">
                {SERVICES.map((s) => (
                  <li key={s.slug}><Link to={s.path}>{s.name}</Link></li>
                ))}
              </ul>
            </aside>
          </Reveal>
        </div>
      </section>

      <CTASection title="Ready to book a repair?" text="Tell us what is wrong and where you are, and we will take it from there." />
    </>
  )
}
