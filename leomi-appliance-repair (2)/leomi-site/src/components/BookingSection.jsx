import { CalendarCheck } from 'lucide-react'
import Button from './Button'
import Reveal from './Reveal'
import BookingCalendar from './BookingCalendar'
import { useBooking } from './BookingProvider'
import { SITE } from '../config/site'

const STEPS = [
  ['1 · Pick a date', 'Any day of the week'],
  ['2 · Choose a time', '7:00 AM to 10:00 PM'],
  ['3 · Share your details', 'Appliance, area and phone'],
  ['4 · We confirm', 'By phone or WhatsApp'],
]

/** Dedicated booking section: copy and steps on the left, the animated calendar on the right. */
export default function BookingSection() {
  const { openBooking } = useBooking()
  return (
    <section className="section booking" id="booking" aria-labelledby="booking-title">
      <div className="container booking__grid">
        <div className="booking__copy">
          <Reveal>
            <p className="eyebrow">Book an appointment</p>
            <h2 id="booking-title">Book a repair visit in minutes</h2>
            <p className="booking__lead">
              Choose a day and a time that suits you, tell us which appliance needs attention, and we will confirm your visit.
              We are open every day, including Sundays, from 7:00 AM to 10:00 PM.
            </p>
          </Reveal>
          <ul className="booking__steps">
            {STEPS.map(([a, b]) => <li key={a}><span>{a}</span><strong>{b}</strong></li>)}
          </ul>
          <Button size="lg" variant="secondary" icon={CalendarCheck} onClick={() => openBooking()}>Book an Appointment</Button>
          <p className="booking__alt">Prefer to talk? Call or WhatsApp {SITE.phoneDisplay}.</p>
        </div>
        <div className="booking__visual"><BookingCalendar /></div>
      </div>
    </section>
  )
}
