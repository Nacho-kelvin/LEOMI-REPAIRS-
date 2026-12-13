import { useMemo, useState } from 'react'
import { MapPin, ArrowRight, MessageCircle, Search, CalendarCheck, X } from 'lucide-react'
import Slider from '../components/Slider'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import Button from '../components/Button'
import WhatsAppButton from '../components/WhatsAppButton'
import SectionHeading from '../components/SectionHeading'
import CTASection from '../components/CTASection'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal'
import { SERVICE_AREA_COVERAGE, whatsappLink } from '../config/site'

const STEPS = [
  { icon: MessageCircle, title: 'Tell us where you are', text: 'Send your estate or area by call or WhatsApp.' },
  { icon: Search, title: 'We confirm coverage', text: 'We check that we can reach you and let you know honestly.' },
  { icon: CalendarCheck, title: 'We arrange the visit', text: 'Once confirmed, we agree a time that works for you.' },
]

export default function ServiceAreas() {
  const [query, setQuery] = useState('')
  const [county, setCounty] = useState('All')
  const normalizedQuery = query.trim().toLowerCase()

  const visibleCoverage = useMemo(() => {
    return SERVICE_AREA_COVERAGE
      .filter((group) => county === 'All' || group.county === county)
      .map((group) => ({
        ...group,
        regions: group.regions
          .map((region) => ({
            ...region,
            areas: region.areas.filter((area) =>
              !normalizedQuery ||
              area.toLowerCase().includes(normalizedQuery) ||
              region.name.toLowerCase().includes(normalizedQuery) ||
              group.county.toLowerCase().includes(normalizedQuery)
            ),
          }))
          .filter((region) => region.areas.length > 0),
      }))
      .filter((group) => group.regions.length > 0)
  }, [county, normalizedQuery])

  const visibleAreaCount = visibleCoverage.reduce(
    (total, group) => total + group.regions.reduce((sum, region) => sum + region.areas.length, 0),
    0
  )

  return (
    <>
      <Seo
        title="Service Areas"
        description="Browse Leomi appliance repair coverage across Nairobi and Kiambu, including major towns, estates and neighbourhoods."
        path="/service-areas"
      />
      <PageHero
        eyebrow="Service Areas"
        title="Appliance repair across Nairobi and Kiambu."
        text="Browse our broad coverage across both counties. Search for your town, estate or neighbourhood, then ask us to confirm a visit."
        breadcrumbs={[{ label: 'Service Areas' }]}
      >
        <WhatsAppButton size="lg" label="Check your area" message="Hello Leomi, do you cover my area? My location is: " />
        <Button to="/contact" size="lg" variant="outline" icon={CalendarCheck}>Book a Repair</Button>
      </PageHero>

      <section className="section" aria-labelledby="areas-title">
        <div className="container">
          <SectionHeading
            id="areas-title"
            eyebrow="Where we work"
            title="Find your area"
            text="Search the full coverage list or choose a county. Exact availability is confirmed before a technician is booked."
          />
          <div className="coverage-toolbar">
            <label className="coverage-search">
              <Search size={20} aria-hidden="true" />
              <span className="sr-only">Search service areas</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search your town or estate"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} aria-label="Clear area search">
                  <X size={18} aria-hidden="true" />
                </button>
              )}
            </label>
            <div className="coverage-filters" aria-label="Filter by county">
              {['All', 'Kiambu County', 'Nairobi County'].map((option) => (
                <button
                  type="button"
                  key={option}
                  className={county === option ? 'is-active' : ''}
                  aria-pressed={county === option}
                  onClick={() => setCounty(option)}
                >
                  {option === 'All' ? 'All areas' : option.replace(' County', '')}
                </button>
              ))}
            </div>
            <p className="coverage-count" aria-live="polite">
              {visibleAreaCount} {visibleAreaCount === 1 ? 'area' : 'areas'} shown
            </p>
          </div>

          <div className="coverage-countries">
            {visibleCoverage.map((group) => (
              <Reveal key={group.county} className="coverage-county">
                <div className="coverage-county__heading">
                  <div>
                    <span className="coverage-county__eyebrow">County coverage</span>
                    <h3>{group.county}</h3>
                  </div>
                  <span className="coverage-county__count">
                    {group.regions.reduce((sum, region) => sum + region.areas.length, 0)} areas
                  </span>
                </div>
                <div className="coverage-regions">
                  {group.regions.map((region) => (
                    <div key={region.name} className="coverage-region">
                      <h4>{region.name}</h4>
                      <div className="coverage-area-list">
                        {region.areas.map((area) => (
                          <a
                            key={area}
                            href={whatsappLink(`Hello Leomi, do you cover ${area}? I need help with an appliance.`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Ask Leomi about service in ${area} on WhatsApp`}
                          >
                            <MapPin size={15} aria-hidden="true" />
                            <span>{area}</span>
                            <ArrowRight size={15} aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
          {visibleCoverage.length === 0 && (
            <div className="coverage-empty">
              <Search size={28} aria-hidden="true" />
              <h3>No exact match found</h3>
              <p>Try a nearby town or send us your exact location on WhatsApp.</p>
              <WhatsAppButton label="Ask about my location" message="Hello Leomi, do you cover my area? My location is: " />
            </div>
          )}
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="coverage-title">
        <div className="container">
          <SectionHeading
            id="coverage-title"
            eyebrow="How coverage works"
            title="Confirm your location in three steps"
            text="We would rather confirm than overpromise. Here is how it works."
          />
          <Reveal><Slider label="How we confirm coverage" breakpoint="md" trackClassName="steps steps--three">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <article key={title} className="step">
                <span className="step__number">0{i + 1}</span>
                <span className="step__icon"><Icon size={30} strokeWidth={1.7} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </Slider></Reveal>
        </div>
      </section>

      <CTASection
        title="Not sure if we cover your area?"
        text="Contact us and let us help. Share your location and we will confirm the next steps."
        whatsappMessage="Hello Leomi, do you cover my area? My location is: "
      />
    </>
  )
}
