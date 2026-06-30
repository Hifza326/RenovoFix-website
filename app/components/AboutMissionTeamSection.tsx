const blocks = [
  {
    label: 'Our Team',
    heading: 'Experienced Professionals You Can Trust',
    paragraphs: [
      'Our team consists of highly experienced professionals with extensive property maintenance experience across the UAE. We employ qualified AC technicians skilled in the maintenance and installation of chillers, package units, and split air conditioning systems.',
      'Our team also includes qualified electricians, plumbers, carpenters, and painters who have spent years working in their respective trades. Every project is carefully coordinated and supervised by dedicated professionals to ensure high standards of quality, safety, and efficiency.',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
      </svg>
    ),
  },
  {
    label: 'Our Mission',
    heading: 'Reliable Service, Honest Pricing, Real Results',
    paragraphs: [
      'Our mission is to deliver professional and reliable maintenance services at transparent, affordable prices. We carefully diagnose each issue and provide effective solutions using our expertise and industry knowledge — with no hidden charges, ever.',
      'By understanding our clients\' needs and expectations, we aim to provide the most suitable solutions and achieve complete customer satisfaction through quality service and dependable support.',
    ],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
]

export default function AboutMissionTeamSection() {
  return (
    <section className="bg-[#F5F7F9] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {blocks.map((block) => (
            <div
              key={block.label}
              className="bg-white rounded-3xl p-8 lg:p-10 shadow-sm border border-transparent hover:border-[#1E817C]/15 hover:shadow-md transition-all group"
            >
              {/* Icon tile */}
              <div className="w-12 h-12 rounded-xl bg-[#1E817C]/10 group-hover:bg-[#1E817C] flex items-center justify-center text-[#1E817C] group-hover:text-white transition-colors mb-6">
                {block.icon}
              </div>

              {/* Label */}
              <span className="type-label text-[#1E817C] block mb-3">{block.label}</span>

              {/* Heading */}
              <h2 className="type-card text-[#0F172A] mb-5">{block.heading}</h2>

              {/* Divider */}
              <div className="w-10 h-0.5 bg-[#1E817C]/30 mb-6" />

              {/* Paragraphs */}
              <div className="space-y-4">
                {block.paragraphs.map((p, i) => (
                  <p key={i} className="type-body text-[#64748B] leading-relaxed">{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
