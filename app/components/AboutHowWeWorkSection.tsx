const steps = [
  {
    number: '01',
    title: 'Understanding Customer Requirements',
    description:
      'We start by listening carefully to understand your property needs, the scope of work, and any specific concerns before recommending any solution.',
  },
  {
    number: '02',
    title: 'Recommending the Best Solutions',
    description:
      'Our experts assess the issue on-site and propose the most effective, long-lasting approach — never over-selling, always focused on what you actually need.',
  },
  {
    number: '03',
    title: 'Optimising the Budget',
    description:
      'We provide a clear, itemised quote upfront so you know exactly what you\'re paying for. No hidden fees, no surprises after the job is done.',
  },
  {
    number: '04',
    title: 'Ensuring Customer Satisfaction',
    description:
      'Our technicians work to the highest standards and only sign off once the job is complete and you\'re fully satisfied with the result.',
  },
  {
    number: '05',
    title: 'Achieving Operational Excellence',
    description:
      'Every completed job is reviewed for quality assurance, helping us continuously raise the bar and deliver consistently outstanding service.',
  },
]

export default function AboutHowWeWorkSection() {
  return (
    <section className="bg-[#153063] py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-14">
          <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-4">
            <span className="block w-4 h-px bg-[#1E817C]" />
            Our Process
          </span>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2 className="type-section text-white max-w-md">
              How We Work
            </h2>
            <p className="type-body text-white/50 max-w-sm sm:text-right">
              A consistent, five-step process that puts your property — and your peace of mind — first.
            </p>
          </div>
          {/* Divider */}
          <div className="mt-8 h-px bg-white/10" />
        </div>

        {/* Steps grid — 3 top, 2 bottom (centred) */}
        <div className="space-y-5">

          {/* Row 1: steps 1–3 */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {steps.slice(0, 3).map((step) => (
              <StepCard key={step.number} step={step} />
            ))}
          </div>

          {/* Row 2: steps 4–5, centred */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:max-w-2xl sm:mx-auto">
            {steps.slice(3).map((step) => (
              <StepCard key={step.number} step={step} />
            ))}
          </div>

        </div>

      </div>
    </section>
  )
}

function StepCard({ step }: { step: (typeof steps)[number] }) {
  return (
    <div className="relative bg-white/[0.06] border border-white/10 rounded-2xl p-7 overflow-hidden group hover:bg-white/[0.10] transition-colors">

      {/* Watermark number */}
      <span
        aria-hidden="true"
        className="absolute -bottom-4 -right-2 font-bold leading-none select-none pointer-events-none"
        style={{ fontSize: '6rem', color: 'rgba(255,255,255,0.04)' }}
      >
        {step.number}
      </span>

      {/* Step badge */}
      <span className="type-label text-[#1E817C] block mb-4">{step.number}</span>

      {/* Teal rule */}
      <div className="w-8 h-0.5 bg-[#1E817C]/50 mb-5 group-hover:w-12 transition-all duration-300" />

      {/* Title */}
      <h3 className="type-card text-white mb-3">{step.title}</h3>

      {/* Description */}
      <p className="type-body text-white/55 leading-relaxed">{step.description}</p>

    </div>
  )
}
