import { type Metadata } from 'next'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import AboutIntroSection from '../components/AboutIntroSection'
import AboutMissionTeamSection from '../components/AboutMissionTeamSection'
import AboutHowWeWorkSection from '../components/AboutHowWeWorkSection'

export const metadata: Metadata = {
  title: 'About Us | RenovoFix — Home Maintenance Dubai',
  description:
    'Learn about RenovoFix — Dubai\'s trusted home maintenance company. Certified technicians, transparent pricing, and same-day response across the UAE.',
}

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <AboutIntroSection />
        <AboutMissionTeamSection />
        <AboutHowWeWorkSection />
      </main>
      <Footer />
    </>
  )
}
