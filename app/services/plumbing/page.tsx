import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import FAQAccordion from '../../components/FAQAccordion'

export const metadata: Metadata = {
  title: 'Plumbing Services Dubai | Repairs, Leak Detection & Drain Cleaning | RenovoFix',
  description:
    'Professional plumbing solutions for residential and commercial properties across Dubai. Leak detection, drain cleaning, water heaters, pumps, and more. Same-day response.',
}

/* ─── Data ─────────────────────────────────────────────────────────────── */

const benefits = [
  'Prevent costly repairs',
  'Improve water efficiency',
  'Maintain water pressure',
  'Protect property from damage',
  'Increase system lifespan',
  'Improve overall safety',
]

const plumbingServices = [
  {
    title: 'Water Pump Repair & Replacement',
    description:
      'Reliable water supply depends on properly functioning pumps and pressure systems. Our technicians provide professional repair, replacement, and installation services to ensure consistent performance.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      </svg>
    ),
  },
  {
    title: 'Water Heater Services',
    description:
      'We provide water heater troubleshooting, repair, replacement, and installation services. Our technicians work with a wide range of residential and commercial water heating systems.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z" />
      </svg>
    ),
  },
  {
    title: 'Sanitary Ware Repair & Installation',
    description:
      'From leaking faucets to damaged bathroom fixtures, we repair and replace sinks, mixers, flush systems, valves, floor drains, and related plumbing components.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75a4.5 4.5 0 0 1-4.884 4.484c-1.076-.091-2.264.071-2.95.904l-7.152 8.684a2.548 2.548 0 1 1-3.586-3.586l8.684-7.152c.833-.686.995-1.874.904-2.95a4.5 4.5 0 0 1 6.336-4.486l-3.276 3.276a3.004 3.004 0 0 0 2.25 2.25l3.276-3.276c.256.565.398 1.192.398 1.852Z" />
      </svg>
    ),
  },
  {
    title: 'Drain Cleaning & Unclogging',
    description:
      'Blocked drains can lead to unpleasant odors, slow drainage, and potential water damage. We use professional methods to clear blockages and restore proper flow safely and efficiently.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="m9 12.75 3 3m0 0 3-3m-3 3v-7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
  },
  {
    title: 'Water Tank Cleaning',
    description:
      'Regular water tank cleaning helps maintain water quality and prevent the buildup of bacteria, sediment, and contaminants. Our technicians follow professional procedures to ensure safe and hygienic water storage.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
      </svg>
    ),
  },
  {
    title: 'Water Leak Detection',
    description:
      'Hidden leaks can cause structural damage and increased water bills. Our plumbers use professional inspection methods to identify leaks quickly and perform effective repairs before further damage occurs.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
      </svg>
    ),
  },
]

const warningSigns = [
  'Low water pressure',
  'Leaking faucets or pipes',
  'Slow drainage',
  'Unpleasant odors',
  'Water stains on walls or ceilings',
  'Unusual pipe noises',
  'High water bills',
  'Water heater problems',
]

const maintenanceBenefits = [
  {
    title: 'Reduced Repair Costs',
    description: 'Routine inspections help identify minor issues before they become major repairs.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5z" />
      </svg>
    ),
  },
  {
    title: 'Water Conservation',
    description: 'Prompt leak repairs reduce water waste and improve efficiency across your property.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-1.2 5.4-6 7.8-6 12a6 6 0 0 0 12 0c0-4.2-4.8-6.6-6-12Z" />
      </svg>
    ),
  },
  {
    title: 'Improved Safety',
    description: 'Regular maintenance prevents flooding, contamination, and water-related property damage.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: 'Better System Performance',
    description: 'Maintained plumbing systems operate more efficiently and reliably day to day.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    title: 'Extended Equipment Lifespan',
    description: 'Proper care helps maximise the lifespan of plumbing components and fixtures.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
  },
  {
    title: 'Peace of Mind',
    description: 'Knowing your plumbing system is functioning properly reduces unexpected disruptions.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" />
      </svg>
    ),
  },
]

const whyChoose = [
  {
    title: 'Certified Professionals',
    description: 'Experienced technicians trained to handle residential and commercial plumbing systems.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: 'Fast Response',
    description: 'Prompt service across Dubai to minimise downtime and inconvenience.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    title: 'Quality Workmanship',
    description: 'Professional repairs and installations completed to the highest standards.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
      </svg>
    ),
  },
  {
    title: 'Transparent Pricing',
    description: 'Clear quotations with no hidden costs before any work begins.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5z" />
      </svg>
    ),
  },
  {
    title: 'Complete Property Solutions',
    description: 'Access to plumbing, electrical, handyman, AC, and maintenance services through one trusted provider.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
      </svg>
    ),
  },
  {
    title: 'Customer-Focused Service',
    description: 'Reliable support and long-term maintenance solutions tailored to your property.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" />
      </svg>
    ),
  },
]

const faqs = [
  {
    question: 'What plumbing services do you provide?',
    answer:
      'We offer leak repairs, drain cleaning, water heater services, water pump repair, sanitary ware installation, water tank cleaning, and general plumbing maintenance for residential and commercial properties across Dubai.',
  },
  {
    question: 'How do I know if I have a hidden leak?',
    answer:
      'Signs include an unexplained increase in your water bill, low water pressure, damp patches on walls or ceilings, mold or mildew growth, or unusual sounds within walls or pipes. If you notice any of these, contact us for a professional inspection.',
  },
  {
    question: 'How often should plumbing systems be inspected?',
    answer:
      "We recommend periodic inspections — at minimum once a year — to identify potential issues before they develop into major repairs. Properties with older pipework or high occupancy may benefit from more frequent checks.",
  },
  {
    question: 'Do you provide emergency plumbing services?',
    answer:
      'Yes. Our team can respond quickly to urgent plumbing issues throughout Dubai. Call or WhatsApp us directly for fast assistance with burst pipes, severe leaks, or blocked drains.',
  },
  {
    question: 'Can you replace water heaters?',
    answer:
      'Yes. We provide water heater replacement and installation services for all types of residential and commercial water heating systems. Our technicians will assess your current setup and recommend the best solution.',
  },
]

/* ─── Page ──────────────────────────────────────────────────────────────── */

export default function PlumbingServicesPage() {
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
                  Plumbing Services
                </span>
                <h1 className="type-hero text-white mb-5">
                  Professional Plumbing Services in Dubai
                </h1>
                <p className="type-nav text-[#1E817C] mb-5 tracking-wide">
                  Repairs&nbsp;&nbsp;•&nbsp;&nbsp;Leak Detection&nbsp;&nbsp;•&nbsp;&nbsp;Drain Cleaning&nbsp;&nbsp;•&nbsp;&nbsp;Water Heaters&nbsp;&nbsp;•&nbsp;&nbsp;Water Pumps
                </p>
                <p className="type-body-lg text-white/60 mb-10 leading-relaxed max-w-xl">
                  RenovoFix provides professional plumbing solutions for residential and commercial properties across Dubai. From emergency repairs to preventive maintenance, our experienced plumbers ensure reliable, efficient, and long-lasting results.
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
                    src="/Plumbing.png"
                    alt="Professional plumber at work"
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

        {/* ── 2. Why Plumbing Maintenance Matters ─────────── */}
        <section className="bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">
              <div>
                <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-5">
                  <span className="block w-4 h-px bg-[#1E817C]" />
                  Why It Matters
                </span>
                <h2 className="type-section text-[#0F172A] mb-5">Why Plumbing Maintenance Matters</h2>
                <p className="type-body-lg text-[#64748B] leading-relaxed">
                  A well-maintained plumbing system is essential for the comfort, safety, and efficiency of any property. Small plumbing issues can quickly develop into costly repairs if left unresolved. Regular maintenance helps protect your property, conserve water, and ensure uninterrupted operation.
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

        {/* ── 3. Our Plumbing Services ─────────────────────── */}
        <section className="bg-[#F5F7F9] py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-4">
                <span className="block w-4 h-px bg-[#1E817C]" />
                What We Offer
                <span className="block w-4 h-px bg-[#1E817C]" />
              </span>
              <h2 className="type-section text-[#0F172A] max-w-lg mx-auto">Our Plumbing Services</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {plumbingServices.map((svc) => (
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

        {/* ── 4. Signs You Need Plumbing Services ─────────── */}
        <section className="bg-[#153063] py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl mb-12">
              <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-4">
                <span className="block w-4 h-px bg-[#1E817C]" />
                Warning Signs
              </span>
              <h2 className="type-section text-white mb-4">Signs You Need Professional Plumbing Services</h2>
              <p className="type-body text-white/55 leading-relaxed">If you notice any of the following, it may be time to schedule a plumbing inspection.</p>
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

        {/* ── 5. Benefits of Regular Maintenance ──────────── */}
        <section className="bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-4">
                <span className="block w-4 h-px bg-[#1E817C]" />
                Maintenance Benefits
                <span className="block w-4 h-px bg-[#1E817C]" />
              </span>
              <h2 className="type-section text-[#0F172A] max-w-lg mx-auto">Benefits of Regular Plumbing Maintenance</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {maintenanceBenefits.map((item) => (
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
              <h2 className="type-section text-[#0F172A] max-w-lg mx-auto">Why Choose RenovoFix for Plumbing</h2>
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
              Reliable Plumbing Solutions for Every Property
            </h2>
            <p className="type-body-lg text-white/55 max-w-lg mx-auto mb-10">
              Whether you need emergency plumbing repairs, routine maintenance, leak detection, or system upgrades, RenovoFix is ready to help.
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
