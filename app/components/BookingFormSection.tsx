'use client'

import { useState, type FormEvent } from 'react'

const serviceOptions = [
  'AC Services',
  'Plumbing',
  'Electrical',
  'Renovation & Refurbishment',
  'Painting',
  'Handyman',
  'Water Tank Cleaning',
  'Water Heater Repair & Installation',
]

const trustPoints = [
  'Certified technicians dispatched same day',
  'Transparent pricing — no hidden charges',
  'Serving Dubai & UAE since day one',
]

export default function BookingFormSection() {
  const [selected, setSelected] = useState<string[]>([])
  const [submitted, setSubmitted] = useState(false)

  function toggle(service: string) {
    setSelected((prev) =>
      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service]
    )
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // TODO: wire to backend / email service
    setSubmitted(true)
  }

  return (
    <section id="book" className="bg-[#153063] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">

          {/* ── Left: Copy ───────────────────────────────── */}
          <div className="lg:col-span-2 lg:pt-4">

            {/* Badge */}
            <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-5">
              <span className="block w-4 h-px bg-[#1E817C]" />
              Book a Service
            </span>

            <h2 className="type-section text-white mb-5 max-w-sm">
              Ready to Fix It? Let&apos;s Get Started
            </h2>

            <p className="type-body-lg text-white/55 mb-10 max-w-sm leading-relaxed">
              Fill in the form and our team will get back to you within the hour to confirm your booking.
            </p>

            {/* Trust points */}
            <ul className="space-y-4">
              {trustPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#1E817C]/20 flex-shrink-0 flex items-center justify-center">
                    <svg className="w-3 h-3 text-[#1E817C]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="type-body text-white/60 leading-snug">{point}</span>
                </li>
              ))}
            </ul>

            {/* Direct contact */}
            <div className="mt-10 pt-8 border-t border-white/10">
              <p className="type-caption text-white/40 mb-3 uppercase tracking-widest">Prefer to call?</p>
              <a
                href="tel:+971566371078"
                className="type-body-lg font-semibold text-white hover:text-[#1E817C] transition-colors"
              >
                +971 56 637 1078
              </a>
            </div>
          </div>

          {/* ── Right: Form card ─────────────────────────── */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10">

              {submitted ? (
                /* Success state */
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#1E817C]/10 flex items-center justify-center mb-5">
                    <svg className="w-8 h-8 text-[#1E817C]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
                    </svg>
                  </div>
                  <h3 className="type-card text-[#0F172A] mb-2">Booking Request Sent!</h3>
                  <p className="type-body text-[#64748B]">
                    We&apos;ll contact you within the hour to confirm your appointment.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 type-button text-[#1E817C] hover:text-[#153063] transition-colors underline underline-offset-2"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">

                  {/* Row 1: Name + Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="type-label text-[#0F172A] block mb-2">
                        Your Name <span className="text-[#1E817C]">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Full name"
                        className="w-full type-body text-[#0F172A] placeholder:text-[#94A3B8] bg-[#F5F7F9] border border-transparent rounded-xl px-4 py-3 outline-none focus:border-[#1E817C] focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="date" className="type-label text-[#0F172A] block mb-2">
                        Choose Date
                      </label>
                      <input
                        id="date"
                        name="date"
                        type="date"
                        className="w-full type-body text-[#0F172A] bg-[#F5F7F9] border border-transparent rounded-xl px-4 py-3 outline-none focus:border-[#1E817C] focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  {/* Row 2: Address + Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="address" className="type-label text-[#0F172A] block mb-2">
                        Address <span className="text-[#1E817C]">*</span>
                      </label>
                      <input
                        id="address"
                        name="address"
                        type="text"
                        required
                        placeholder="Enter your address"
                        className="w-full type-body text-[#0F172A] placeholder:text-[#94A3B8] bg-[#F5F7F9] border border-transparent rounded-xl px-4 py-3 outline-none focus:border-[#1E817C] focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="type-label text-[#0F172A] block mb-2">
                        Your Phone <span className="text-[#1E817C]">*</span>
                      </label>
                      <div className="flex items-center bg-[#F5F7F9] border border-transparent rounded-xl overflow-hidden focus-within:border-[#1E817C] focus-within:bg-white transition-colors">
                        <span className="flex items-center gap-1.5 px-3 border-r border-[#E2E8F0] flex-shrink-0">
                          {/* UAE flag emoji */}
                          <span className="text-base leading-none" aria-hidden="true">🇦🇪</span>
                          <span className="type-caption text-[#64748B]">+971</span>
                        </span>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          placeholder="50 000 0000"
                          className="flex-1 type-body text-[#0F172A] placeholder:text-[#94A3B8] bg-transparent px-3 py-3 outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Services checkboxes */}
                  <div>
                    <p className="type-label text-[#0F172A] mb-3">
                      Required Services <span className="text-[#1E817C]">*</span>
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {serviceOptions.map((service) => {
                        const checked = selected.includes(service)
                        return (
                          <button
                            key={service}
                            type="button"
                            onClick={() => toggle(service)}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-colors ${
                              checked
                                ? 'bg-[#1E817C]/8 border-[#1E817C] text-[#0F172A]'
                                : 'bg-[#F5F7F9] border-transparent text-[#64748B] hover:border-[#1E817C]/30'
                            }`}
                          >
                            {/* Custom checkbox */}
                            <span
                              className={`w-4 h-4 rounded flex-shrink-0 border-2 flex items-center justify-center transition-colors ${
                                checked ? 'bg-[#1E817C] border-[#1E817C]' : 'border-[#CBD5E1] bg-white'
                              }`}
                            >
                              {checked && (
                                <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24" aria-hidden="true">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                                </svg>
                              )}
                            </span>
                            <span className="type-caption leading-snug">{service}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="type-label text-[#0F172A] block mb-2">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Tell us more about the service you need…"
                      className="w-full type-body text-[#0F172A] placeholder:text-[#94A3B8] bg-[#F5F7F9] border border-transparent rounded-xl px-4 py-3 outline-none focus:border-[#1E817C] focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full type-button bg-[#153063] hover:bg-[#1E817C] text-white py-4 rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    Book a Service
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                    </svg>
                  </button>

                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
