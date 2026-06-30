import Image from 'next/image'

export default function AboutIntroSection() {
  return (
    <section className="bg-white py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* ── Left: Image block ──────────────────────────── */}
          <div className="relative">

            {/* Decorative offset square */}
            <div
              aria-hidden="true"
              className="absolute -top-5 -left-5 w-48 h-48 rounded-2xl bg-[#1E817C]/10 z-0"
            />

            {/* Teal accent bar */}
            <div
              aria-hidden="true"
              className="absolute top-8 -left-1.5 w-1.5 h-32 rounded-full bg-[#1E817C] z-10"
            />

            {/* Image card */}
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
              <Image
                src="/About.png"
                alt="RenovoFix technician at work"
                fill
                className="object-cover"
              />
            </div>

          </div>

          {/* ── Right: Text block ──────────────────────────── */}
          <div>

            {/* Badge */}
            <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-5">
              <span className="block w-4 h-px bg-[#1E817C]" />
              About RenovoFix
            </span>

            <h1 className="type-section text-[#0F172A] mb-6">
              Dubai&apos;s Trusted Home Maintenance Company
            </h1>

            <p className="type-body-lg text-[#64748B] mb-5 leading-relaxed">
              RenovoFix is a professional maintenance and property care company delivering expert technical services across Dubai and the UAE. Our team of certified technicians specialises in maintaining, repairing, and renovating residential, commercial, and retail properties.
            </p>

            <p className="type-body text-[#64748B] mb-8 leading-relaxed">
              Every project is carefully supervised by skilled professionals to ensure quality results, safety, and efficiency. From a leaking pipe to a full apartment refurbishment, we approach every job with the same commitment to precision and care.
            </p>

            {/* CTA row */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="/contact"
                className="type-button inline-flex items-center justify-center gap-2 bg-[#153063] hover:bg-[#1E817C] text-white px-7 py-3.5 rounded-full transition-colors"
              >
                Get a Free Quote
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </a>
              <a
                href="tel:+971566371078"
                className="type-button text-[#153063] hover:text-[#1E817C] transition-colors"
              >
                +971 56 637 1078
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
