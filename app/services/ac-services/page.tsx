import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import FAQAccordion from '../../components/FAQAccordion'

export const metadata: Metadata = {
  title: 'AC Services Dubai | Repair, Installation & Maintenance | RenovoFix',
  description:
    'Professional AC repair, installation, maintenance, duct cleaning, and coil cleaning across Dubai and the UAE. Certified technicians, same-day response, clear pricing.',
}

/* ─── Data ────────────────────────────────────────────────────────────── */

const acBenefits = [
  'Improved cooling efficiency',
  'Better indoor air quality',
  'Lower electricity bills',
  'Extended equipment lifespan',
  'Reduced repair costs',
  'Improved system reliability',
]

const acServices = [
  {
    title: 'AC Repair',
    description:
      'Professional diagnosis and repair for all types of air conditioning systems. We identify and resolve cooling issues, electrical faults, refrigerant problems, water leakage, unusual noises, and system failures to restore comfort quickly and efficiently.',
    listLabel: 'Common Issues We Fix',
    list: [
      'Weak cooling performance',
      'Water leakage',
      'Unpleasant odors',
      'Excessive noise',
      'Thermostat issues',
      'AC unit not turning on',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l5.653-4.655m4.597 3.032A5.925 5.925 0 0 0 12 6.75a6 6 0 0 0-5.941 5.25" />
      </svg>
    ),
  },
  {
    title: 'AC Installation',
    description:
      'Proper installation is essential for efficiency, reliability, and long-term performance. Our technicians install air conditioning systems for residential and commercial properties using professional tools and industry best practices.',
    listLabel: 'Installation Services',
    list: [
      'Split AC systems',
      'Ducted systems',
      'Replacement units',
      'Residential installations',
      'Commercial installations',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
  },
  {
    title: 'AC Servicing & Preventive Maintenance',
    description:
      'Regular servicing helps keep your air conditioning system operating efficiently throughout Dubai\'s demanding climate. We recommend servicing every 4 months to maintain performance and prevent unexpected breakdowns.',
    listLabel: "What's Included",
    list: [
      'Filter cleaning',
      'Thermostat inspection',
      'Performance testing',
      'Drain line inspection',
      'Electrical component check',
      'System efficiency assessment',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5m-9-6h.008v.008H12v-.008ZM12 15h.008v.008H12V15Zm0 2.25h.008v.008H12v-.008Z" />
      </svg>
    ),
  },
  {
    title: 'AC Duct Cleaning',
    description:
      'Clean ductwork contributes to healthier indoor air and improved cooling performance. Over time, dust, allergens, lint, and debris accumulate inside air ducts and circulate throughout your property.',
    listLabel: 'Benefits',
    list: [
      'Cleaner indoor air',
      'Improved airflow',
      'Better cooling efficiency',
      'Reduced allergens',
      'Enhanced system performance',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
      </svg>
    ),
  },
  {
    title: 'AC Coil Cleaning',
    description:
      'Dirty evaporator and condenser coils can significantly reduce cooling efficiency and increase energy consumption. Our coil cleaning service removes accumulated dust, debris, mold, and contaminants that affect system performance.',
    listLabel: 'Benefits',
    list: [
      'Improved cooling capacity',
      'Better airflow',
      'Enhanced indoor air quality',
      'Lower energy consumption',
      'Extended system lifespan',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
      </svg>
    ),
  },
]

const warningSigns = [
  'Warm air from vents',
  'Weak airflow',
  'Increased humidity indoors',
  'Unusual noises',
  'Water leakage',
  'Bad odors',
  'Rising electricity bills',
  'Frequent system shutdowns',
]

const whyChoose = [
  {
    title: 'Certified Technicians',
    description: 'Skilled professionals with experience across residential and commercial AC systems.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: 'Fast Response',
    description: 'Prompt scheduling and efficient same-day service across Dubai and the UAE.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    title: 'Quality Workmanship',
    description: 'Professional standards and attention to detail on every repair, installation, and service.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
      </svg>
    ),
  },
  {
    title: 'Transparent Pricing',
    description: 'Clear, itemised quotations upfront — no hidden charges, no surprises after the job.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5z" />
      </svg>
    ),
  },
  {
    title: 'Complete AC Solutions',
    description: 'Repair, installation, maintenance, duct cleaning, and coil cleaning — all under one roof.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
      </svg>
    ),
  },
  {
    title: 'Customer-Focused Service',
    description: 'Reliable support and long-term maintenance solutions built around your schedule and needs.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" />
      </svg>
    ),
  },
]

const faqs = [
  {
    question: 'How often should AC units be serviced in Dubai?',
    answer:
      "We recommend servicing every 4 months due to Dubai's climate and the continuous, year-round usage AC systems endure. Regular servicing prevents breakdowns and maintains performance during peak summer demand.",
  },
  {
    question: 'How do I know if my AC needs repair?',
    answer:
      'Common signs include weak or warm airflow, water leaking from the unit, unusual noises (rattling, grinding, hissing), unpleasant odors, and a sudden spike in electricity bills. If you notice any of these, contact us for a diagnostic visit.',
  },
  {
    question: 'Is duct cleaning necessary?',
    answer:
      "Yes. Over time, dust, allergens, and debris accumulate inside air ducts and circulate throughout your property. Duct cleaning improves indoor air quality, airflow, and cooling efficiency — especially important in Dubai's dusty environment.",
  },
  {
    question: 'How long does AC installation take?',
    answer:
      'Most residential split AC installations can be completed within a few hours. Ducted system installations or larger commercial projects may take longer depending on the property size and system requirements. Our team will advise on the timeline before work begins.',
  },
  {
    question: 'Do you provide emergency AC repair?',
    answer:
      'Yes. Our team can respond quickly to urgent AC issues across Dubai. Call or WhatsApp us directly for fast assistance with emergency repairs.',
  },
]

/* ─── Page ────────────────────────────────────────────────────────────── */

export default function ACServicesPage() {
  return (
    <>
      <Navbar />
      <main>

        {/* ── 1. Hero ─────────────────────────────────────── */}
        <section className="bg-[#153063] pt-32 pb-20 overflow-hidden relative">
          {/* Subtle teal glow */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 60% 50%, rgba(30,129,124,0.08) 0%, transparent 65%)',
            }}
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-5">
                  <span className="block w-4 h-px bg-[#1E817C]" />
                  AC Services
                </span>

                <h1 className="type-hero text-white mb-5">
                  Professional AC Services in Dubai
                </h1>

                <p className="type-nav text-[#1E817C] mb-5 tracking-wide">
                  Repair&nbsp;&nbsp;•&nbsp;&nbsp;Installation&nbsp;&nbsp;•&nbsp;&nbsp;Maintenance&nbsp;&nbsp;•&nbsp;&nbsp;Duct Cleaning&nbsp;&nbsp;•&nbsp;&nbsp;Coil Cleaning
                </p>

                <p className="type-body-lg text-white/60 mb-10 leading-relaxed max-w-xl">
                  RenovoFix provides complete air conditioning solutions for homes, villas, offices, and commercial properties across Dubai. From emergency repairs to preventive maintenance, our certified technicians ensure reliable cooling and long-term performance.
                </p>

                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/contact"
                    className="type-button inline-flex items-center justify-center gap-2 bg-[#1E817C] hover:bg-[#186e69] text-white px-8 py-4 rounded-full transition-colors"
                  >
                    Book a Service
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                    </svg>
                  </Link>
                  <Link
                    href="/contact"
                    className="type-button inline-flex items-center justify-center gap-2 border border-white/25 hover:border-white/50 text-white px-8 py-4 rounded-full transition-colors"
                  >
                    Get a Free Quote
                  </Link>
                </div>
              </div>

              <div className="relative mt-8 lg:mt-0">
                <div className="relative rounded-2xl overflow-hidden aspect-video lg:aspect-[4/3] shadow-2xl">
                  <Image
                    src="/AC.png"
                    alt="Professional AC service technician"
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

        {/* ── 2. Why Regular AC Care Matters ──────────────── */}
        <section className="bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">

              {/* Left */}
              <div>
                <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-5">
                  <span className="block w-4 h-px bg-[#1E817C]" />
                  Why It Matters
                </span>
                <h2 className="type-section text-[#0F172A] mb-5">
                  Why Regular AC Care Matters
                </h2>
                <p className="type-body-lg text-[#64748B] leading-relaxed">
                  Dubai&apos;s climate puts heavy demands on air conditioning systems throughout the year. Regular maintenance helps improve cooling performance, reduce energy consumption, maintain indoor air quality, and prevent costly breakdowns.
                </p>
              </div>

              {/* Right: benefits grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {acBenefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-center gap-3 bg-[#F5F7F9] rounded-xl px-4 py-3.5"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#1E817C]/15 flex-shrink-0 flex items-center justify-center">
                      <svg className="w-3 h-3 text-[#1E817C]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
                      </svg>
                    </span>
                    <span className="type-body text-[#0F172A]">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 3. Our AC Services ───────────────────────────── */}
        <section className="bg-[#F5F7F9] py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-4">
                <span className="block w-4 h-px bg-[#1E817C]" />
                What We Offer
                <span className="block w-4 h-px bg-[#1E817C]" />
              </span>
              <h2 className="type-section text-[#0F172A] max-w-lg mx-auto">
                Our AC Services
              </h2>
            </div>

            {/* Row 1: first 3 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {acServices.slice(0, 3).map((svc) => (
                <ServiceCard key={svc.title} svc={svc} />
              ))}
            </div>
            {/* Row 2: last 2 centred */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:max-w-2xl md:mx-auto">
              {acServices.slice(3).map((svc) => (
                <ServiceCard key={svc.title} svc={svc} />
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. Signs Your AC Needs Attention ────────────── */}
        <section className="bg-[#153063] py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl mb-12">
              <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-4">
                <span className="block w-4 h-px bg-[#1E817C]" />
                Warning Signs
              </span>
              <h2 className="type-section text-white mb-4">
                Signs Your AC Needs Attention
              </h2>
              <p className="type-body text-white/55 leading-relaxed">
                You may require professional AC service if you notice any of the following.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {warningSigns.map((sign) => (
                <div
                  key={sign}
                  className="flex items-start gap-3 bg-white/[0.06] border border-white/10 rounded-2xl px-5 py-4 hover:bg-white/[0.10] transition-colors"
                >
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

        {/* ── 5. Why Choose RenovoFix ─────────────────────── */}
        <section className="bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-4">
                <span className="block w-4 h-px bg-[#1E817C]" />
                Why RenovoFix
                <span className="block w-4 h-px bg-[#1E817C]" />
              </span>
              <h2 className="type-section text-[#0F172A] max-w-lg mx-auto">
                Why Choose RenovoFix for AC Services
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyChoose.map((item) => (
                <div
                  key={item.title}
                  className="group bg-[#F5F7F9] rounded-2xl p-7 hover:bg-white hover:shadow-md border border-transparent hover:border-[#1E817C]/15 transition-all"
                >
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

        {/* ── 6. FAQ ──────────────────────────────────────── */}
        <section className="bg-[#F5F7F9] py-20 lg:py-28">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-4">
                <span className="block w-4 h-px bg-[#1E817C]" />
                FAQ
                <span className="block w-4 h-px bg-[#1E817C]" />
              </span>
              <h2 className="type-section text-[#0F172A]">
                Frequently Asked Questions
              </h2>
            </div>
            <FAQAccordion items={faqs} />
          </div>
        </section>

        {/* ── 7. Final CTA ────────────────────────────────── */}
        <section className="bg-[#153063] py-20 lg:py-28 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(30,129,124,0.10) 0%, transparent 65%)',
            }}
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
            <h2 className="type-section text-white mb-4 max-w-xl mx-auto">
              Keep Your Property Cool All Year Round
            </h2>
            <p className="type-body-lg text-white/55 max-w-lg mx-auto mb-10">
              Whether you need AC repair, installation, servicing, duct cleaning, or coil cleaning, RenovoFix is ready to help.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="type-button inline-flex items-center justify-center gap-2 bg-[#1E817C] hover:bg-[#186e69] text-white px-8 py-4 rounded-full transition-colors"
              >
                Book a Service
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="type-button inline-flex items-center justify-center gap-2 border border-white/25 hover:border-white/50 text-white px-8 py-4 rounded-full transition-colors"
              >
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

/* ─── Sub-component ───────────────────────────────────────────────────── */

function ServiceCard({
  svc,
}: {
  svc: (typeof acServices)[number]
}) {
  return (
    <div className="bg-white rounded-2xl p-7 shadow-sm border border-transparent hover:border-[#1E817C]/15 hover:shadow-md transition-all group flex flex-col">
      {/* Icon */}
      <div className="w-12 h-12 rounded-xl bg-[#1E817C]/10 group-hover:bg-[#1E817C] flex items-center justify-center text-[#1E817C] group-hover:text-white transition-colors mb-5">
        {svc.icon}
      </div>

      {/* Title */}
      <h3 className="type-card text-[#0F172A] mb-3">{svc.title}</h3>

      {/* Description */}
      <p className="type-body text-[#64748B] leading-relaxed mb-5">{svc.description}</p>

      {/* Bullet list */}
      <div className="mt-auto pt-5 border-t border-gray-100">
        <p className="type-label text-[#1E817C] mb-3">{svc.listLabel}</p>
        <ul className="space-y-2">
          {svc.list.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#1E817C] flex-shrink-0" />
              <span className="type-body text-[#64748B]">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
