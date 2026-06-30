import Image from 'next/image'

const trustItems = [
  'Licensed & Insured',
  'Same-Day Response',
  'No Hidden Charges',
]

export default function Hero() {
  return (
    <section className="relative bg-[#153063] min-h-[85vh] flex items-center overflow-hidden">
      {/* Background photo */}
      <Image
        src="/Home Hero Sec.png"
        alt=""
        fill
        className="object-cover object-right sm:object-center"
        priority
        aria-hidden="true"
      />

      {/* Dark overlay for text legibility */}
      <div aria-hidden="true" className="absolute inset-0 bg-[#153063]/75 z-[1]" />

      {/* Subtle teal radial glow for depth */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[700px] h-[700px] translate-x-1/3 -translate-y-1/4 rounded-full pointer-events-none z-[2]"
        style={{
          background: 'radial-gradient(circle, rgba(30,129,124,0.09) 0%, transparent 65%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 lg:py-32">
        <div className="max-w-2xl">

          {/* Location badge */}
          <div className="inline-flex items-center gap-2 mb-8 px-3.5 py-1.5 rounded-full border border-[#1E817C]/40 bg-[#1E817C]/10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1E817C] block" />
            <span className="type-label text-[#1E817C]">Dubai &amp; UAE</span>
          </div>

          {/* H1 */}
          <h1 className="type-hero text-white mb-6">
            Professional Home{' '}
            <br className="hidden sm:block" />
            Maintenance{' '}
            <br className="hidden sm:block" />
            Company in the UAE
          </h1>

          {/* Subheadline — services list */}
          <p className="type-nav text-[#1E817C] font-medium mb-5 tracking-wide">
            AC &bull; Plumbing &bull; Electrical &bull; Water Tank Cleaning &bull; Annual Maintenance Contracts
          </p>

          {/* Supporting line */}
          <p className="type-body-lg text-white/60 mb-10 max-w-xl">
            Certified technicians. Same-day response. Clear pricing with no surprises.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#book"
              className="type-button inline-flex justify-center items-center gap-2 bg-[#1E817C] hover:bg-[#186e69] text-white px-8 py-4 rounded-full transition-colors"
            >
              Book a Service
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.5}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
            <a
              href="#book"
              className="type-button inline-flex justify-center items-center border-2 border-white/25 hover:border-white/50 hover:bg-white/5 text-white px-8 py-4 rounded-full transition-all"
            >
              Get a Free Quote
            </a>
          </div>

          {/* Trust row */}
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 mt-12">
            {trustItems.map((item) => (
              <span key={item} className="type-caption flex items-center gap-2 text-white/50">
                <svg
                  className="w-4 h-4 text-[#1E817C] flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                {item}
              </span>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
