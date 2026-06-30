import React from 'react'
import Link from 'next/link'
const steps = [
  {
    step: '01',
    title: 'Choose a Service',
    description:
      'Select the type of home maintenance service you need from our range of professional solutions.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
      </svg>
    ),
  },
  {
    step: '02',
    title: 'Book Your Service',
    description:
      'Choose your preferred date and time, and our team will confirm your booking.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
      </svg>
    ),
  },
  {
    step: '03',
    title: 'Relax',
    description:
      'Once your service is confirmed, our professionals will arrive and take care of everything efficiently.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
]

export default function HowItWorksSection() {
  return (
    <section className="bg-[#153063] py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Badge */}
        <div className="flex justify-center mb-5">
          <span className="type-label inline-flex items-center gap-2 text-[#1E817C]">
            <span className="block w-4 h-px bg-[#1E817C]" />
            Simple Process
            <span className="block w-4 h-px bg-[#1E817C]" />
          </span>
        </div>

        {/* Heading */}
        <h2 className="type-section text-white text-center mb-4 max-w-2xl mx-auto">
          How to Get Started with Our Maintenance Services
        </h2>

        {/* Lead */}
        <p className="type-body-lg text-white/55 text-center max-w-lg mx-auto mb-16">
          Booking is quick and easy — we handle everything so you don&apos;t have to.
        </p>

        {/* Steps */}
        <div className="flex flex-col lg:flex-row items-stretch gap-5 lg:gap-0">
          {steps.map((step, i) => (
            <React.Fragment key={step.step}>

              {/* Card */}
              <div className="relative flex-1 bg-white/[0.07] border border-white/10 rounded-2xl p-8 overflow-hidden group hover:bg-white/[0.10] transition-colors">

                {/* Watermark number */}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-3 -right-1 font-bold leading-none select-none pointer-events-none"
                  style={{ fontSize: '7rem', color: 'rgba(255,255,255,0.05)' }}
                >
                  {step.step}
                </span>

                {/* Step label */}
                <p className="type-label text-[#1E817C] mb-5">Step {step.step}</p>

                {/* Icon tile */}
                <div className="w-14 h-14 bg-[#1E817C] rounded-xl flex items-center justify-center text-white mb-6 group-hover:bg-[#186e69] transition-colors">
                  {step.icon}
                </div>

                {/* Title */}
                <h3 className="type-card text-white mb-3">{step.title}</h3>

                {/* Description */}
                <p className="type-body text-white/60 leading-relaxed">{step.description}</p>

              </div>

              {/* Connecting arrow — desktop only */}
              {i < steps.length - 1 && (
                <div className="hidden lg:flex items-center justify-center w-14 flex-shrink-0 pt-4">
                  <svg
                    className="w-5 h-5 text-[#1E817C]/40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </div>
              )}

              {/* Connecting line — mobile only */}
              {i < steps.length - 1 && (
                <div className="lg:hidden flex justify-start pl-11">
                  <div className="w-px h-6 border-l-2 border-dashed border-[#1E817C]/30" />
                </div>
              )}

            </React.Fragment>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-16">
          <a
            href="#book"
            className="type-button inline-flex items-center justify-center gap-2 bg-[#1E817C] hover:bg-[#186e69] text-white px-8 py-4 rounded-full transition-colors"
          >
            Book a Service
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </a>
          <a
            href="tel:+971566371078"
            className="type-button text-white/60 hover:text-white transition-colors"
          >
            or call +971 56 637 1078
          </a>
        </div>

      </div>
    </section>
  )
}
