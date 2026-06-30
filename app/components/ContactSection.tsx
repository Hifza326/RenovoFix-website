'use client'

import { useState, type FormEvent } from 'react'

const contactInfo = [
  {
    label: 'Phone',
    value: '+971 56 637 1078',
    href: 'tel:+971566371078',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    value: 'Chat on WhatsApp',
    href: 'https://wa.me/971566371078',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    value: 'info@renovofix.com',
    href: 'mailto:info@renovofix.com',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
      </svg>
    ),
  },
  {
    label: 'Location',
    value: 'Dubai, United Arab Emirates',
    href: 'https://maps.google.com/?q=Dubai,UAE',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    value: '@renovofix',
    href: 'https://www.instagram.com/renovofix/',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    label: 'Working Hours',
    value: 'Sun – Thu: 9:00 AM – 5:00 PM',
    href: null,
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
  },
]

const serviceOptions = [
  'AC Services',
  'Plumbing',
  'Electrical',
  'Handyman',
  'Painting',
  'Water Tank Cleaning',
  'Water Heater Services',
  'Renovation & Refurbishment',
  'Annual Maintenance Contract',
  'Other',
]

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="bg-[#F5F7F9] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">

          {/* ── Left: Contact info ───────────────────────── */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="type-section text-[#0F172A] mb-2">Get in Touch</h2>
            <p className="type-body text-[#64748B] mb-8 leading-relaxed">
              Our team is available six days a week. Reach out via any channel below and we&apos;ll get back to you within the hour.
            </p>

            {contactInfo.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 bg-white rounded-2xl px-5 py-4 shadow-sm border border-transparent hover:border-[#1E817C]/15 hover:shadow-md transition-all group"
              >
                <span className="mt-0.5 w-10 h-10 rounded-xl bg-[#1E817C]/10 group-hover:bg-[#1E817C] flex-shrink-0 flex items-center justify-center text-[#1E817C] group-hover:text-white transition-colors">
                  {item.icon}
                </span>
                <div className="min-w-0">
                  <p className="type-label text-[#94A3B8] mb-0.5">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="type-body text-[#0F172A] hover:text-[#1E817C] transition-colors break-all"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="type-body text-[#0F172A]">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* ── Right: Form ──────────────────────────────── */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 sm:p-10">

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#1E817C]/10 flex items-center justify-center mb-5">
                    <svg className="w-8 h-8 text-[#1E817C]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
                    </svg>
                  </div>
                  <h3 className="type-card text-[#0F172A] mb-2">Message Sent!</h3>
                  <p className="type-body text-[#64748B]">We&apos;ll be in touch within the hour.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 type-button text-[#1E817C] hover:text-[#153063] transition-colors underline underline-offset-2"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="type-card text-[#0F172A] mb-1">Send Us a Message</h3>
                  <p className="type-body text-[#64748B] mb-8">We&apos;ll confirm your booking or quote within the hour.</p>

                  <form onSubmit={handleSubmit} noValidate className="space-y-5">

                    {/* Row 1: Name + Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="c-name" className="type-label text-[#0F172A] block mb-2">
                          Your Name <span className="text-[#1E817C]">*</span>
                        </label>
                        <input
                          id="c-name"
                          name="name"
                          type="text"
                          required
                          placeholder="Full name"
                          className="w-full type-body text-[#0F172A] placeholder:text-[#94A3B8] bg-[#F5F7F9] border border-transparent rounded-xl px-4 py-3 outline-none focus:border-[#1E817C] focus:bg-white transition-colors"
                        />
                      </div>
                      <div>
                        <label htmlFor="c-phone" className="type-label text-[#0F172A] block mb-2">
                          Phone <span className="text-[#1E817C]">*</span>
                        </label>
                        <div className="flex items-center bg-[#F5F7F9] border border-transparent rounded-xl overflow-hidden focus-within:border-[#1E817C] focus-within:bg-white transition-colors">
                          <span className="flex items-center gap-1.5 px-3 border-r border-[#E2E8F0] flex-shrink-0">
                            <span className="text-base leading-none" aria-hidden="true">🇦🇪</span>
                            <span className="type-caption text-[#64748B]">+971</span>
                          </span>
                          <input
                            id="c-phone"
                            name="phone"
                            type="tel"
                            required
                            placeholder="50 000 0000"
                            className="flex-1 type-body text-[#0F172A] placeholder:text-[#94A3B8] bg-transparent px-3 py-3 outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="c-email" className="type-label text-[#0F172A] block mb-2">
                        Email Address
                      </label>
                      <input
                        id="c-email"
                        name="email"
                        type="email"
                        placeholder="your@email.com"
                        className="w-full type-body text-[#0F172A] placeholder:text-[#94A3B8] bg-[#F5F7F9] border border-transparent rounded-xl px-4 py-3 outline-none focus:border-[#1E817C] focus:bg-white transition-colors"
                      />
                    </div>

                    {/* Service */}
                    <div>
                      <label htmlFor="c-service" className="type-label text-[#0F172A] block mb-2">
                        Service Needed
                      </label>
                      <select
                        id="c-service"
                        name="service"
                        defaultValue=""
                        className="w-full type-body text-[#0F172A] bg-[#F5F7F9] border border-transparent rounded-xl px-4 py-3 outline-none focus:border-[#1E817C] focus:bg-white transition-colors appearance-none"
                      >
                        <option value="" disabled>Select a service…</option>
                        {serviceOptions.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="c-message" className="type-label text-[#0F172A] block mb-2">
                        Message <span className="text-[#1E817C]">*</span>
                      </label>
                      <textarea
                        id="c-message"
                        name="message"
                        required
                        rows={5}
                        placeholder="Describe the issue or service you need…"
                        className="w-full type-body text-[#0F172A] placeholder:text-[#94A3B8] bg-[#F5F7F9] border border-transparent rounded-xl px-4 py-3 outline-none focus:border-[#1E817C] focus:bg-white transition-colors resize-none"
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      className="w-full type-button bg-[#153063] hover:bg-[#1E817C] text-white py-4 rounded-xl transition-colors flex items-center justify-center gap-2"
                    >
                      Send Message
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                      </svg>
                    </button>

                  </form>
                </>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
