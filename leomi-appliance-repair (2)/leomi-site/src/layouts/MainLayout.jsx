import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageLoader from '../components/PageLoader'
import { FloatingWhatsApp } from '../components/WhatsAppButton'
import ScrollManager from '../components/ScrollManager'
import { BackToTop, ScrollProgress } from '../components/ScrollUI'
import BookingProvider from '../components/BookingProvider'

export default function MainLayout() {
  const { pathname } = useLocation()
  return (
    <BookingProvider>
      <a className="skip-link" href="#main">Skip to main content</a>
      <ScrollManager />
      <ScrollProgress />
      <Header />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<PageLoader />}>
          <motion.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
            <Outlet />
          </motion.div>
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
      <FloatingWhatsApp />
    </BookingProvider>
  )
}
