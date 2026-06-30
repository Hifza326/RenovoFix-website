import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ServicesSection from './components/ServicesSection'
import HowItWorksSection from './components/HowItWorksSection'
import WhyChooseUsSection from './components/WhyChooseUsSection'
import BookingFormSection from './components/BookingFormSection'
import Footer from './components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ServicesSection />
        <HowItWorksSection />
        <WhyChooseUsSection />
        <BookingFormSection />
      </main>
      <Footer />
    </>
  )
}
