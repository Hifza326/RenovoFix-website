import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import FAQAccordion from '../components/FAQAccordion'

export const metadata: Metadata = {
  title: 'Annual Maintenance Contracts Dubai | AMC Plans for Homes & Villas | RenovoFix',
  description:
    'RenovoFix Annual Maintenance Contracts cover AC servicing, plumbing, electrical, and priority support for residential properties across Dubai. Essential, Plus, and Premium plans available.',
}

/* ─── Data ─────────────────────────────────────────────────────────────── */

const whyBenefits = [
  'Priority service response',
  'Preventive maintenance',
  'Reduced repair costs',
  'Improved equipment lifespan',
  'Dedicated support',
  'Predictable annual costs',
]

const plans = [
  {
    name: 'Essential',
    price: 'AED 1,299',
    period: '/ Year',
    tagline: 'Ideal for apartments and smaller properties.',
    highlight: false,
    includes: [
      '2 AC Services Per Year',
      'Annual Electrical Inspection',
      'Annual Plumbing Inspection',
      'Priority Booking',
      'WhatsApp Support',
      '4 Service Callouts Per Year',
      'Discount on Additional Services',
    ],
  },
  {
    name: 'Plus',
    price: 'AED 2,499',
    period: '/ Year',
    tagline: 'Ideal for larger apartments and townhouses.',
    highlight: true,
    includes: [
      '3 AC Services Per Year',
      'Annual Electrical Inspection',
      'Annual Plumbing Inspection',
      'Priority Scheduling',
      '24/7 Support',
      '12 Service Callouts Per Year',
      'Preferred Response Time',
      '10% Discount on Additional Services',
    ],
  },
  {
    name: 'Premium',
    price: 'AED 4,499',
    period: '/ Year',
    tagline: 'Designed for villas and premium properties.',
    highlight: false,
    includes: [
      '4 AC Services Per Year',
      'Annual Electrical Inspection',
      'Annual Plumbing Inspection',
      'Priority Emergency Support',
      '24/7 Support',
      'Unlimited Service Requests*',
      'Fast Response Priority',
      'Dedicated Account Coordinator',
      '15% Discount on Additional Services',
    ],
  },
]

const servicesCovered = [
  {
    title: 'Air Conditioning',
    items: ['AC Servicing', 'Troubleshooting', 'Minor Repairs', 'Performance Checks'],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
      </svg>
    ),
  },
  {
    title: 'Plumbing',
    items: ['Leak Detection', 'Minor Repairs', 'Plumbing Inspections', 'Fixture Checks'],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c-1.2 5.4-6 7.8-6 12a6 6 0 0 0 12 0c0-4.2-4.8-6.6-6-12Z" />
      </svg>
    ),
  },
  {
    title: 'Electrical',
    items: ['Safety Inspections', 'Minor Electrical Repairs', 'Socket & Switch Checks', 'Lighting Assessments'],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
]

const responseTimes = [
  {
    plan: 'Premium',
    emergency: 'Within 90 Minutes*',
    nonEmergency: 'Same Day*',
    highlight: true,
  },
  {
    plan: 'Plus',
    emergency: 'Within 2 Hours*',
    nonEmergency: 'Within 24 Hours*',
    highlight: false,
  },
  {
    plan: 'Essential',
    emergency: '—',
    nonEmergency: 'Priority Scheduling Based on Availability',
    highlight: false,
  },
]

const whyChoosePoints = [
  {
    title: 'Prevent Problems Before They Happen',
    description: 'Regular inspections help identify issues before they become expensive repairs.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: 'Priority Access',
    description: 'AMC customers receive faster scheduling and priority support.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    title: 'Better Equipment Performance',
    description: 'Routine servicing helps systems operate more efficiently.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
      </svg>
    ),
  },
  {
    title: 'One Trusted Maintenance Partner',
    description: 'AC, Plumbing, Electrical, Handyman, Renovation, and General Maintenance under one roof.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
      </svg>
    ),
  },
  {
    title: 'Transparent Service',
    description: 'Clear communication, professional technicians, and no hidden surprises.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5z" />
      </svg>
    ),
  },
]

const faqs = [
  {
    question: 'Which plan is best for apartments?',
    answer:
      'The Essential Plan is designed for apartments and smaller properties.',
  },
  {
    question: 'Which plan is recommended for villas?',
    answer:
      'The Premium Plan offers the highest level of support and coverage for larger properties.',
  },
  {
    question: 'Are emergency visits included?',
    answer:
      'Yes, depending on the selected plan.',
  },
  {
    question: 'Can I upgrade my plan later?',
    answer:
      'Yes. Plans can be upgraded at any time.',
  },
  {
    question: 'Do AMC members receive discounts?',
    answer:
      'Yes. All plans include special pricing on selected additional services.',
  },
]

/* ─── Page ──────────────────────────────────────────────────────────────── */

export default function AnnualContractsPage() {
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
                  Annual Maintenance Contracts
                </span>
                <h1 className="type-hero text-white mb-5">
                  Protect Your Property All Year Round
                </h1>
                <p className="type-nav text-[#1E817C] mb-5 tracking-wide">
                  Preventive Maintenance&nbsp;&nbsp;•&nbsp;&nbsp;Priority Support&nbsp;&nbsp;•&nbsp;&nbsp;Peace of Mind
                </p>
                <p className="type-body-lg text-white/60 mb-10 leading-relaxed max-w-xl">
                  RenovoFix Annual Maintenance Contracts are designed to keep your property&apos;s essential systems operating efficiently throughout the year. From regular AC servicing to priority support for plumbing and electrical issues, our maintenance plans help reduce unexpected breakdowns, extend equipment lifespan, and provide complete peace of mind.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/contact" className="type-button inline-flex items-center justify-center gap-2 bg-[#1E817C] hover:bg-[#186e69] text-white px-8 py-4 rounded-full transition-colors">
                    Get a Free Consultation
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" /></svg>
                  </Link>
                  <a href="#plans" className="type-button inline-flex items-center justify-center gap-2 border border-white/25 hover:border-white/50 text-white px-8 py-4 rounded-full transition-colors">
                    Compare Plans
                  </a>
                </div>
              </div>

              <div className="relative mt-8 lg:mt-0">
                <div className="relative rounded-2xl overflow-hidden aspect-video lg:aspect-[4/3] shadow-2xl">
                  <Image
                    src="/Annual.png"
                    alt="Annual maintenance contract technician"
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

        {/* ── 2. Why Choose an AMC ─────────────────────────── */}
        <section className="bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">
              <div>
                <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-5">
                  <span className="block w-4 h-px bg-[#1E817C]" />
                  Why It Matters
                </span>
                <h2 className="type-section text-[#0F172A] mb-5">Why Choose an Annual Maintenance Contract?</h2>
                <p className="type-body-lg text-[#64748B] leading-relaxed">
                  Unexpected maintenance issues can lead to costly repairs, inconvenience, and disruption to your daily life. Our Annual Maintenance Contracts provide proactive care, priority support, and professional assistance whenever you need it.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {whyBenefits.map((b) => (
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

        {/* ── 3. Pricing Plans ─────────────────────────────── */}
        <section id="plans" className="bg-[#F5F7F9] py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-4">
                <span className="block w-4 h-px bg-[#1E817C]" />
                Our Plans
                <span className="block w-4 h-px bg-[#1E817C]" />
              </span>
              <h2 className="type-section text-[#0F172A] max-w-lg mx-auto">Choose Your Plan</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`relative rounded-3xl flex flex-col ${
                    plan.highlight
                      ? 'bg-[#153063] shadow-2xl ring-2 ring-[#1E817C] md:-mt-4 md:-mb-4'
                      : 'bg-white shadow-sm border border-gray-100'
                  }`}
                >
                  {plan.highlight && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <span className="type-label bg-[#1E817C] text-white px-4 py-1.5 rounded-full whitespace-nowrap">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className={`p-8 pt-10 border-b ${plan.highlight ? 'border-white/10' : 'border-gray-100'}`}>
                    <p className={`type-label mb-2 ${plan.highlight ? 'text-[#1E817C]' : 'text-[#1E817C]'}`}>
                      {plan.name}
                    </p>
                    <div className="flex items-baseline gap-1 mb-2">
                      <span className={`text-3xl font-bold tracking-tight ${plan.highlight ? 'text-white' : 'text-[#0F172A]'}`}>
                        {plan.price}
                      </span>
                      <span className={`type-body ${plan.highlight ? 'text-white/50' : 'text-[#94A3B8]'}`}>
                        {plan.period}
                      </span>
                    </div>
                    <p className={`type-body leading-snug ${plan.highlight ? 'text-white/55' : 'text-[#64748B]'}`}>
                      {plan.tagline}
                    </p>
                  </div>

                  <div className="p-8 flex flex-col flex-1">
                    <ul className="space-y-3 mb-8 flex-1">
                      {plan.includes.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span className={`mt-0.5 w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center ${
                            plan.highlight ? 'bg-[#1E817C]/20' : 'bg-[#1E817C]/10'
                          }`}>
                            <svg className="w-3 h-3 text-[#1E817C]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                              <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
                            </svg>
                          </span>
                          <span className={`type-body leading-snug ${plan.highlight ? 'text-white/80' : 'text-[#0F172A]'}`}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/contact"
                      className={`type-button w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl transition-colors ${
                        plan.highlight
                          ? 'bg-[#1E817C] hover:bg-[#186e69] text-white'
                          : 'bg-[#153063] hover:bg-[#1E817C] text-white'
                      }`}
                    >
                      Get Started
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-center type-caption text-[#94A3B8] mt-8">
              * Subject to location and service availability. Prices are starting rates. Contact us for a tailored quote.
            </p>
          </div>
        </section>

        {/* ── 4. Services Covered ──────────────────────────── */}
        <section className="bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-4">
                <span className="block w-4 h-px bg-[#1E817C]" />
                Coverage
                <span className="block w-4 h-px bg-[#1E817C]" />
              </span>
              <h2 className="type-section text-[#0F172A] max-w-lg mx-auto">Services Covered</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {servicesCovered.map((svc) => (
                <div key={svc.title} className="bg-[#F5F7F9] rounded-2xl p-8 border border-transparent hover:border-[#1E817C]/15 hover:bg-white hover:shadow-md transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-[#1E817C]/10 group-hover:bg-[#1E817C] flex items-center justify-center text-[#1E817C] group-hover:text-white transition-colors mb-5">
                    {svc.icon}
                  </div>
                  <h3 className="type-card text-[#0F172A] mb-4">{svc.title}</h3>
                  <ul className="space-y-2.5">
                    {svc.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#1E817C] flex-shrink-0" />
                        <span className="type-body text-[#64748B]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. Response Times ────────────────────────────── */}
        <section className="bg-[#153063] py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl mb-12">
              <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-4">
                <span className="block w-4 h-px bg-[#1E817C]" />
                Response Times
              </span>
              <h2 className="type-section text-white mb-4">How Quickly We Respond</h2>
              <p className="type-body text-white/55 leading-relaxed">
                AMC members receive priority scheduling. Response times vary by plan.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {responseTimes.map((rt) => (
                <div
                  key={rt.plan}
                  className={`rounded-2xl p-7 ${
                    rt.highlight
                      ? 'bg-[#1E817C]/20 border border-[#1E817C]/40'
                      : 'bg-white/[0.06] border border-white/10'
                  }`}
                >
                  <p className="type-label text-[#1E817C] mb-5">{rt.plan} Plan</p>
                  <div className="space-y-5">
                    <div>
                      <p className="type-caption text-white/40 uppercase tracking-widest mb-1">Emergency Response</p>
                      <p className={`type-card ${rt.highlight ? 'text-white' : 'text-white/70'}`}>{rt.emergency}</p>
                    </div>
                    <div className="border-t border-white/10 pt-5">
                      <p className="type-caption text-white/40 uppercase tracking-widest mb-1">Non-Emergency</p>
                      <p className={`type-body leading-snug ${rt.highlight ? 'text-white' : 'text-white/70'}`}>{rt.nonEmergency}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="type-caption text-white/30 mt-6">* Subject to location and service availability.</p>
          </div>
        </section>

        {/* ── 6. Why Homeowners Choose RenovoFix AMC ────────── */}
        <section className="bg-[#F5F7F9] py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-4">
                <span className="block w-4 h-px bg-[#1E817C]" />
                Why RenovoFix AMC
                <span className="block w-4 h-px bg-[#1E817C]" />
              </span>
              <h2 className="type-section text-[#0F172A] max-w-lg mx-auto">Why Homeowners Choose RenovoFix AMC</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyChoosePoints.map((item) => (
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
              Maintenance Made Simple
            </h2>
            <p className="type-body-lg text-white/55 max-w-lg mx-auto mb-10">
              Choose a maintenance plan that fits your property and enjoy reliable support throughout the year.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className="type-button inline-flex items-center justify-center gap-2 bg-[#1E817C] hover:bg-[#186e69] text-white px-8 py-4 rounded-full transition-colors">
                Get a Free Consultation
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" /></svg>
              </Link>
              <Link href="/contact" className="type-button inline-flex items-center justify-center gap-2 border border-white/25 hover:border-white/50 text-white px-8 py-4 rounded-full transition-colors">
                Request a Quote
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
