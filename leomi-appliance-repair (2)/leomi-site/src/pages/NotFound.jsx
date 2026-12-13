import { Home, Wrench } from 'lucide-react'
import Seo from '../components/Seo'
import Button from '../components/Button'
import WhatsAppButton from '../components/WhatsAppButton'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="The page you are looking for could not be found." path="/404" noindex />
      <section className="notfound">
        <div className="container notfound__inner">
          <p className="notfound__code" aria-hidden="true">404</p>
          <h1 className="notfound__title">This page has gone for repairs.</h1>
          <p className="notfound__text">We could not find the page you are looking for. It may have moved, or the link may be incorrect.</p>
          <div className="notfound__actions">
            <Button to="/" size="lg" icon={Home}>Back to Home</Button>
            <Button to="/services" size="lg" variant="outline-light" icon={Wrench}>Our Services</Button>
            <WhatsAppButton size="lg" label="WhatsApp Us" />
          </div>
        </div>
      </section>
    </>
  )
}
