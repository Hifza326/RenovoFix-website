import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import FAQAccordion from '../../components/FAQAccordion'

export const metadata: Metadata = {
  title: 'Water Heater Services Dubai | Repair, Replacement & Installation | RenovoFix',
  description:
    'Professional water heater repair, replacement, installation, and maintenance for residential and commercial properties across Dubai. Same-day response.',
}

/* ─── Data ─────────────────────────────────────────────────────────────── */

const benefits = [
  'Reliable hot water supply',
  'Improved energy efficiency',
  'Reduced risk of leaks',
  'Extended equipment lifespan',
  'Enhanced safety',
  'Lower repair costs',
]

const waterHeaterServices = [
  {
    title: 'Water Heater Installation',
    description:
      'We install a wide range of water heaters for homes, apartments, villas, and commercial properties, ensuring proper sizing and professional installation.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008Z" />
      </svg>
    ),
  },
  {
    title: 'Water Heater Replacement',
    description:
      "If your existing unit is no longer performing efficiently, our technicians can recommend and install a suitable replacement based on your property's requirements.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
      </svg>
    ),
  },
  {
    title: 'Water Heater Repair',
    description:
      'Our team diagnoses and repairs common water heater issues, restoring reliable hot water supply and system performance.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75a4.5 4.5 0 0 1-4.884 4.484c-1.076-.091-2.264.071-2.95.904l-7.152 8.684a2.548 2.548 0 1 1-3.586-3.586l8.684-7.152c.833-.686.995-1.874.904-2.95a4.5 4.5 0 0 1 6.336-4.486l-3.276 3.276a3.004 3.004 0 0 0 2.25 2.25l3.276-3.276c.256.565.398 1.192.398 1.852Z" />
      </svg>
    ),
  },
  {
    title: 'Preventive Maintenance',
    description:
      'Regular maintenance helps improve efficiency, reduce wear, and identify potential problems before they become costly repairs.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: 'Tank Inspection & Safety Checks',
    description:
      'We inspect water heater tanks, electrical connections, valves, and safety components to ensure safe operation and compliance with recommended standards.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
      </svg>
    ),
  },
  {
    title: 'Residential & Commercial Solutions',
    description:
      'We provide water heater services for apartments, villas, offices, restaurants, retail spaces, and commercial facilities.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
      </svg>
    ),
  },
]

const warningSigns = [
  'Insufficient hot water',
  'Water heater not heating properly',
  'Leakage from the tank',
  'Rusty or discolored water',
  'Sediment buildup',
  'Unusual noises',
  'Increased energy consumption',
  'Burning smells or electrical concerns',
]

const serviceBenefits = [
  {
    title: 'Reliable Performance',
    description: 'Ensure consistent access to hot water for your home or business.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
  },
  {
    title: 'Improved Efficiency',
    description: 'Properly maintained systems consume less energy and perform more effectively.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    title: 'Enhanced Safety',
    description: 'Professional inspections help identify potential hazards before they become serious problems.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: 'Longer Equipment Lifespan',
    description: 'Regular servicing and timely replacement help maximize the lifespan of your water heater.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
  },
  {
    title: 'Reduced Repair Costs',
    description: 'Early detection of issues helps prevent expensive emergency repairs.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5z" />
      </svg>
    ),
  },
  {
    title: 'Peace of Mind',
    description: 'Professional installation and maintenance ensure dependable operation throughout the year.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" />
      </svg>
    ),
  },
]

const whyChoose = [
  {
    title: 'Experienced Technicians',
    description: 'Qualified professionals with experience installing, repairing, and maintaining a wide range of water heater systems.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: 'Fast Response',
    description: 'Prompt service across Dubai to minimize inconvenience and downtime.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    title: 'Quality Workmanship',
    description: 'Professional installation and repair services completed to high standards.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
      </svg>
    ),
  },
  {
    title: 'Transparent Pricing',
    description: 'Clear quotations with no hidden costs.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5z" />
      </svg>
    ),
  },
  {
    title: 'Reliable Solutions',
    description: 'We focus on long-term performance and dependable results.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
  },
  {
    title: 'Complete Property Solutions',
    description: 'Access plumbing, AC, electrical, handyman, renovation, and maintenance services through one trusted provider.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
      </svg>
    ),
  },
]

const faqs = [
  {
    question: 'Do you repair and replace water heaters?',
    answer:
      'Yes. We provide water heater repair, replacement, installation, and maintenance services.',
  },
  {
    question: 'What sizes of water heaters do you install?',
    answer:
      'We install a variety of residential and commercial units, typically ranging from 30L to 200L and beyond depending on project requirements.',
  },
  {
    question: 'How do I know if my water heater needs replacement?',
    answer:
      'Common signs include leaks, rusty water, insufficient hot water, unusual noises, and aging equipment that no longer performs efficiently.',
  },
  {
    question: 'Can you install both horizontal and vertical water heaters?',
    answer:
      'Yes. Our technicians install both horizontal and vertical models based on the available space and system requirements.',
  },
  {
    question: 'How long does a water heater installation take?',
    answer:
      'Most installations can be completed within a few hours, depending on the system and site conditions.',
  },
]

/* ─── Page ──────────────────────────────────────────────────────────────── */

export default function WaterHeaterServicesPage() {
  return (
    <>
      <Navbar />
      <main>

        {/* ── 1. Hero ──────────────────────────────────────── */}
        <section className="bg-[#153063] pt-32 pb-20 overflow-hidden relative">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 60% 50%, rgba(30,129,124,0.08) 0%, transparent 65%)' }} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-5">
                  <span className="block w-4 h-px bg-[#1E817C]" />
                  Water Heater Services
                </span>
                <h1 className="type-hero text-white mb-5">
                  Professional Water Heater Services in Dubai
                </h1>
                <p className="type-nav text-[#1E817C] mb-5 tracking-wide">
                  Water Heater Repair&nbsp;&nbsp;•&nbsp;&nbsp;Replacement&nbsp;&nbsp;•&nbsp;&nbsp;Installation&nbsp;&nbsp;•&nbsp;&nbsp;Maintenance
                </p>
                <p className="type-body-lg text-white/60 mb-10 leading-relaxed max-w-xl">
                  RenovoFix provides professional water heater services for residential and commercial properties across Dubai. Whether your water heater requires repair, replacement, maintenance, or a complete new installation, our experienced technicians deliver safe, reliable, and efficient solutions to ensure a continuous supply of hot water.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/contact" className="type-button inline-flex items-center justify-center gap-2 bg-[#1E817C] hover:bg-[#186e69] text-white px-8 py-4 rounded-full transition-colors">
                    Book a Service
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" /></svg>
                  </Link>
                  <Link href="/contact" className="type-button inline-flex items-center justify-center gap-2 border border-white/25 hover:border-white/50 text-white px-8 py-4 rounded-full transition-colors">
                    Get a Free Quote
                  </Link>
                </div>
              </div>

              <div className="relative mt-8 lg:mt-0">
                <div className="relative rounded-2xl overflow-hidden aspect-video lg:aspect-[4/3] shadow-2xl">
                  <Image
                    src="/Water Heater.png"
                    alt="Professional water heater service technician"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <div aria-hidden="true" className="absolute -bottom-4 -right-4 w-28 h-28 rounded-2xl bg-[#1E817C]/20 -z-10" />
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. Why Water Heater Maintenance Matters ──────── */}
        <section className="bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">
              <div>
                <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-5">
                  <span className="block w-4 h-px bg-[#1E817C]" />
                  Why It Matters
                </span>
                <h2 className="type-section text-[#0F172A] mb-5">Why Water Heater Maintenance Matters</h2>
                <p className="type-body-lg text-[#64748B] leading-relaxed mb-5">
                  Water heaters are essential for everyday comfort, providing hot water for showers, cleaning, laundry, and household tasks. Over time, regular usage can cause wear and tear, reducing efficiency and increasing the risk of breakdowns.
                </p>
                <p className="type-body-lg text-[#64748B] leading-relaxed">
                  Routine inspections and timely replacement help maintain performance, improve safety, and extend the lifespan of your water heating system.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {benefits.map((b) => (
                  <div key={b} className="flex items-center gap-3 bg-[#F5F7F9] rounded-xl px-4 py-3.5">
                    <span className="w-5 h-5 rounded-full bg-[#1E817C]/15 flex-shrink-0 flex items-center justify-center">
                      <svg className="w-3 h-3 text-[#1E817C]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
                      </svg>
                    </span>
                    <span className="type-body text-[#0F172A]">{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 3. Our Water Heater Services ─────────────────── */}
        <section className="bg-[#F5F7F9] py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-4">
                <span className="block w-4 h-px bg-[#1E817C]" />
                What We Offer
                <span className="block w-4 h-px bg-[#1E817C]" />
              </span>
              <h2 className="type-section text-[#0F172A] max-w-lg mx-auto">Our Water Heater Services</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {waterHeaterServices.map((svc) => (
                <div key={svc.title} className="bg-white rounded-2xl p-7 shadow-sm border border-transparent hover:border-[#1E817C]/15 hover:shadow-md transition-all group flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-[#1E817C]/10 group-hover:bg-[#1E817C] flex items-center justify-center text-[#1E817C] group-hover:text-white transition-colors mb-5">
                    {svc.icon}
                  </div>
                  <h3 className="type-card text-[#0F172A] mb-3">{svc.title}</h3>
                  <p className="type-body text-[#64748B] leading-relaxed flex-1">{svc.description}</p>
                  <Link href="/contact" className="mt-5 type-button text-[#1E817C] hover:text-[#153063] transition-colors inline-flex items-center gap-1">
                    Book This Service
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" /></svg>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. Signs Your Water Heater May Need Attention ── */}
        <section className="bg-[#153063] py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl mb-12">
              <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-4">
                <span className="block w-4 h-px bg-[#1E817C]" />
                Warning Signs
              </span>
              <h2 className="type-section text-white mb-4">Signs Your Water Heater May Need Attention</h2>
              <p className="type-body text-white/55 leading-relaxed">You may require professional inspection or replacement if you notice any of the following.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {warningSigns.map((sign) => (
                <div key={sign} className="flex items-start gap-3 bg-white/[0.06] border border-white/10 rounded-2xl px-5 py-4 hover:bg-white/[0.10] transition-colors">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#1E817C]/20 flex-shrink-0 flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 text-[#1E817C]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495ZM10 5a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 10 5Zm0 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="type-body text-white/70 leading-snug">{sign}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. Benefits of Professional Water Heater Services */}
        <section className="bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-4">
                <span className="block w-4 h-px bg-[#1E817C]" />
                Service Benefits
                <span className="block w-4 h-px bg-[#1E817C]" />
              </span>
              <h2 className="type-section text-[#0F172A] max-w-lg mx-auto">Benefits of Professional Water Heater Services</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {serviceBenefits.map((item) => (
                <div key={item.title} className="group bg-[#F5F7F9] rounded-2xl p-7 hover:bg-white hover:shadow-md border border-transparent hover:border-[#1E817C]/15 transition-all">
                  <div className="w-11 h-11 rounded-xl bg-[#1E817C]/10 group-hover:bg-[#1E817C] flex items-center justify-center text-[#1E817C] group-hover:text-white transition-colors mb-5">
                    {item.icon}
                  </div>
                  <h3 className="type-card text-[#0F172A] mb-2">{item.title}</h3>
                  <p className="type-body text-[#64748B] leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 6. Why Choose RenovoFix ──────────────────────── */}
        <section className="bg-[#F5F7F9] py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-4">
                <span className="block w-4 h-px bg-[#1E817C]" />
                Why RenovoFix
                <span className="block w-4 h-px bg-[#1E817C]" />
              </span>
              <h2 className="type-section text-[#0F172A] max-w-lg mx-auto">Why Choose RenovoFix for Water Heater Services</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyChoose.map((item) => (
                <div key={item.title} className="group bg-white rounded-2xl p-7 shadow-sm border border-transparent hover:border-[#1E817C]/15 hover:shadow-md transition-all">
                  <div className="w-11 h-11 rounded-xl bg-[#1E817C]/10 group-hover:bg-[#1E817C] flex items-center justify-center text-[#1E817C] group-hover:text-white transition-colors mb-5">
                    {item.icon}
                  </div>
                  <h3 className="type-card text-[#0F172A] mb-2">{item.title}</h3>
                  <p className="type-body text-[#64748B] leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 7. FAQ ────────────────────────────────────────── */}
        <section className="bg-white py-20 lg:py-28">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-4">
                <span className="block w-4 h-px bg-[#1E817C]" />
                FAQ
                <span className="block w-4 h-px bg-[#1E817C]" />
              </span>
              <h2 className="type-section text-[#0F172A]">Frequently Asked Questions</h2>
            </div>
            <FAQAccordion items={faqs} />
          </div>
        </section>

        {/* ── 8. Final CTA ──────────────────────────────────── */}
        <section className="bg-[#153063] py-20 lg:py-28 relative overflow-hidden">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(30,129,124,0.10) 0%, transparent 65%)' }} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
            <h2 className="type-section text-white mb-4 max-w-xl mx-auto">
              Reliable Hot Water Starts with Professional Service
            </h2>
            <p className="type-body-lg text-white/55 max-w-lg mx-auto mb-10">
              Whether you need water heater repair, replacement, installation, or maintenance, RenovoFix is ready to help.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className="type-button inline-flex items-center justify-center gap-2 bg-[#1E817C] hover:bg-[#186e69] text-white px-8 py-4 rounded-full transition-colors">
                Book a Service
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" /></svg>
              </Link>
              <Link href="/contact" className="type-button inline-flex items-center justify-center gap-2 border border-white/25 hover:border-white/50 text-white px-8 py-4 rounded-full transition-colors">
                Get a Free Quote
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
