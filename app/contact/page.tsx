import { type Metadata } from 'next'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import PageHeader from '../components/PageHeader'
import ContactSection from '../components/ContactSection'

export const metadata: Metadata = {
  title: 'Contact Us | RenovoFix — Home Maintenance Dubai',
  description:
    'Get in touch with RenovoFix for home maintenance services in Dubai and the UAE. Call, WhatsApp, or fill in the form for a free quote.',
}

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          label="Contact Us"
          heading="We're Here to Help"
          subheading="Reach out via phone, WhatsApp, or the form below. We respond within the hour."
          image="/Contact.png"
        />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
