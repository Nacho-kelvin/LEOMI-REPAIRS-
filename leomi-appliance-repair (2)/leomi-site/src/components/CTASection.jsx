import { ArrowRight, Phone } from 'lucide-react'
import Button from './Button'
import WhatsAppButton from './WhatsAppButton'
import Reveal from './Reveal'
import { SITE, telLink } from '../config/site'

export default function CTASection({
  title = 'Appliance acting up? One call and we will help.',
  text = 'Tell us what is wrong and where you are. We will get back to you with the next steps.',
  whatsappMessage,
  bookTo = '/contact',
}) {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <Reveal className="container cta__inner">
        <h2 id="cta-title" className="cta__title">{title}</h2>
        <p className="cta__text">{text}</p>
        <div className="cta__actions">
          <Button to={bookTo} size="lg" iconRight={ArrowRight}>Book a Repair</Button>
          <WhatsAppButton size="lg" message={whatsappMessage} />
          <Button href={telLink} variant="outline-light" size="lg" icon={Phone}>
            Call {SITE.phoneDisplay}
          </Button>
        </div>
      </Reveal>
    </section>
  )
}
