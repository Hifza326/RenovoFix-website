import { type Metadata } from 'next'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import PageHeader from '../components/PageHeader'
import OurWorkSection from '../components/OurWorkSection'

export const metadata: Metadata = {
  title: 'Our Work | RenovoFix — Home Maintenance Dubai',
  description:
    'Browse our portfolio of completed maintenance and renovation projects across Dubai and the UAE.',
}

export default function OurWorkPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          label="Our Work"
          heading="Projects We're Proud Of"
          subheading="A look at our maintenance, renovation, and technical service work across Dubai and the UAE."
        />
        <OurWorkSection />
      </main>
      <Footer />
    </>
  )
}
