import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import MainLayout from './layouts/MainLayout'
import ErrorBoundary from './components/ErrorBoundary'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Services = lazy(() => import('./pages/Services'))
const ServiceAreas = lazy(() => import('./pages/ServiceAreas'))
const FAQs = lazy(() => import('./pages/FAQs'))
const Contact = lazy(() => import('./pages/Contact'))
const HowItWorks = lazy(() => import('./pages/HowItWorks'))
const Pricing = lazy(() => import('./pages/Pricing'))
const Brands = lazy(() => import('./pages/Brands'))
const CareGuide = lazy(() => import('./pages/CareGuide'))
const NotFound = lazy(() => import('./pages/NotFound'))
const RefrigeratorRepair = lazy(() => import('./pages/services/RefrigeratorRepair'))
const WashingMachineRepair = lazy(() => import('./pages/services/WashingMachineRepair'))
const AirConditionerRepair = lazy(() => import('./pages/services/AirConditionerRepair'))
const MicrowaveRepair = lazy(() => import('./pages/services/MicrowaveRepair'))
const OvenCooktopRepair = lazy(() => import('./pages/services/OvenCooktopRepair'))

export default function App() {
  return (
    // reducedMotion="user" disables transform animations for people who prefer reduced motion
    <MotionConfig reducedMotion="user">
      <ErrorBoundary>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="services/refrigerator-repair" element={<RefrigeratorRepair />} />
            <Route path="services/washing-machine-repair" element={<WashingMachineRepair />} />
            <Route path="services/air-conditioner-repair" element={<AirConditionerRepair />} />
            <Route path="services/microwave-repair" element={<MicrowaveRepair />} />
            <Route path="services/oven-cooktop-repair" element={<OvenCooktopRepair />} />
            <Route path="how-it-works" element={<HowItWorks />} />
            <Route path="pricing-and-quotes" element={<Pricing />} />
            <Route path="brands" element={<Brands />} />
            <Route path="care-guide" element={<CareGuide />} />
            <Route path="service-areas" element={<ServiceAreas />} />
            <Route path="faqs" element={<FAQs />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </ErrorBoundary>
    </MotionConfig>
  )
}
