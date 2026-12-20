import { lazy, Suspense } from 'react'
import { Navbar } from '@/components/sections/Navbar'
import { HeroSection } from '@/components/sections/HeroSection'

const ServicesSection = lazy(() => import('@/components/sections/ServicesSection').then(m => ({ default: m.ServicesSection })))
const ReviewsMarqueeStrip = lazy(() => import('@/components/sections/ReviewsMarqueeStrip').then(m => ({ default: m.ReviewsMarqueeStrip })))
const ReviewsMasonryGrid = lazy(() => import('@/components/sections/ReviewsMasonryGrid').then(m => ({ default: m.ReviewsMasonryGrid })))
const ContactForm = lazy(() => import('@/components/sections/ContactForm').then(m => ({ default: m.ContactForm })))
const Footer = lazy(() => import('@/components/sections/Footer').then(m => ({ default: m.Footer })))

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <Suspense fallback={<div className="h-64 flex items-center justify-center"><span className="animate-pulse">Loading…</span></div>}>
        <ServicesSection />
      </Suspense>
      <Suspense fallback={<div className="h-64 flex items-center justify-center"><span className="animate-pulse">Loading…</span></div>}>
        <ReviewsMarqueeStrip />
      </Suspense>
      <Suspense fallback={<div className="h-64 flex items-center justify-center"><span className="animate-pulse">Loading…</span></div>}>
        <ReviewsMasonryGrid />
      </Suspense>
      <Suspense fallback={<div className="h-64 flex items-center justify-center"><span className="animate-pulse">Loading…</span></div>}>
        <ContactForm />
      </Suspense>
      <Suspense fallback={<div className="h-64 flex items-center justify-center"><span className="animate-pulse">Loading…</span></div>}>
        <Footer />
      </Suspense>
    </div>
  )
}

export default App