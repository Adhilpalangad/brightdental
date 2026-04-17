import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Loader from './components/Loader'
import FloatingCTA from './components/FloatingCTA'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import WhyUs from './sections/WhyUs'
import Doctors from './sections/Doctors'
import Testimonials from './sections/Testimonials'
import Gallery from './sections/Gallery'
import Booking from './sections/Booking'
import Footer from './components/Footer'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2200)
    return () => clearTimeout(t)
  }, [])

  if (loading) return <Loader />

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Doctors />
        <Testimonials />
        <Gallery />
        <Booking />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  )
}
