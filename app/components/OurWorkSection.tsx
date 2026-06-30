import Link from 'next/link'

type Stage = { label: string; note: string }
type Project = { name: string; location: string; stages: [Stage, Stage, Stage] }
type Service = { title: string; slug: string; description: string; projects: Project[] }

const stageStyles = [
  {
    gradient: 'linear-gradient(145deg, #141e30 0%, #1a2744 100%)',
    badge: 'bg-white/10 text-white/55 border border-white/15',
    dot: 'bg-white/40',
  },
  {
    gradient: 'linear-gradient(145deg, #1c2e50 0%, #153063 100%)',
    badge: 'bg-amber-400/15 text-amber-200 border border-amber-400/20',
    dot: 'bg-amber-400',
  },
  {
    gradient: 'linear-gradient(145deg, #0b3d3a 0%, #1c6e6a 100%)',
    badge: 'bg-[#1E817C]/25 text-[#6BDAD5] border border-[#1E817C]/30',
    dot: 'bg-[#1E817C]',
  },
]

const services: Service[] = [
  {
    title: 'AC Services',
    slug: 'ac-services',
    description: 'Split unit installation, central AC maintenance, duct cleaning, and coil replacement.',
    projects: [
      {
        name: 'Villa Split AC Replacement',
        location: 'Jumeirah, Dubai',
        stages: [
          { label: 'Before', note: 'Old faulty unit — poor cooling' },
          { label: 'In Progress', note: 'New inverter unit installation' },
          { label: 'After', note: 'Fully operational, comfort restored' },
        ],
      },
      {
        name: 'Office Central AC Service',
        location: 'DIFC, Dubai',
        stages: [
          { label: 'Before', note: 'Clogged filters, reduced airflow' },
          { label: 'In Progress', note: 'Filter & coil deep cleaning' },
          { label: 'After', note: 'Efficiency and airflow restored' },
        ],
      },
    ],
  },
  {
    title: 'Plumbing',
    slug: 'plumbing',
    description: 'Leak detection, pipe repair, drain cleaning, and fixture installation.',
    projects: [
      {
        name: 'Water Pipe Leak Repair',
        location: 'Arabian Ranches, Dubai',
        stages: [
          { label: 'Before', note: 'Concealed pipe leak, water damage' },
          { label: 'In Progress', note: 'Pipe access, repair & sealing' },
          { label: 'After', note: 'Leak resolved, surface restored' },
        ],
      },
      {
        name: 'Bathroom Fixture Replacement',
        location: 'Downtown Dubai',
        stages: [
          { label: 'Before', note: 'Worn fixtures, low water pressure' },
          { label: 'In Progress', note: 'Full fixture removal and fitting' },
          { label: 'After', note: 'New fixtures, optimal pressure' },
        ],
      },
    ],
  },
  {
    title: 'Electrical',
    slug: 'electrical',
    description: 'Fault detection, panel upgrades, lighting installation, and wiring.',
    projects: [
      {
        name: 'Distribution Panel Upgrade',
        location: 'JBR, Dubai',
        stages: [
          { label: 'Before', note: 'Overloaded, outdated panel' },
          { label: 'In Progress', note: 'Safe panel replacement' },
          { label: 'After', note: 'New compliant panel installed' },
        ],
      },
      {
        name: 'Lighting Installation',
        location: 'Dubai Marina',
        stages: [
          { label: 'Before', note: 'No lighting, bare ceiling' },
          { label: 'In Progress', note: 'Wiring and fixture mounting' },
          { label: 'After', note: 'Full lighting installed' },
        ],
      },
    ],
  },
  {
    title: 'Handyman',
    slug: 'handyman',
    description: 'TV mounting, shelving, furniture assembly, carpentry, and general repairs.',
    projects: [
      {
        name: 'TV Mounting & Wall Shelving',
        location: 'Palm Jumeirah, Dubai',
        stages: [
          { label: 'Before', note: 'Empty wall, cables exposed' },
          { label: 'In Progress', note: 'Bracket fitting, wire management' },
          { label: 'After', note: 'Clean wall mount and shelving' },
        ],
      },
      {
        name: 'Furniture Assembly & Repair',
        location: 'Mirdif, Dubai',
        stages: [
          { label: 'Before', note: 'Flat-pack furniture, unassembled' },
          { label: 'In Progress', note: 'Careful assembly in progress' },
          { label: 'After', note: 'Complete, sturdy furniture' },
        ],
      },
    ],
  },
  {
    title: 'Painting',
    slug: 'painting',
    description: 'Interior, exterior, villa, and apartment painting with premium finishes.',
    projects: [
      {
        name: 'Villa Interior Full Repaint',
        location: 'Emirates Hills, Dubai',
        stages: [
          { label: 'Before', note: 'Peeling walls, dated colour' },
          { label: 'In Progress', note: 'Prep, priming, and painting' },
          { label: 'After', note: 'Fresh, premium finish throughout' },
        ],
      },
      {
        name: 'Apartment Bedroom Makeover',
        location: 'Sports City, Dubai',
        stages: [
          { label: 'Before', note: 'Scuffed walls, old paint' },
          { label: 'In Progress', note: 'Surface prep and application' },
          { label: 'After', note: 'Crisp, clean new colour' },
        ],
      },
    ],
  },
  {
    title: 'Water Tank Cleaning',
    slug: 'water-tank-cleaning',
    description: 'Rooftop and underground tank decontamination and disinfection.',
    projects: [
      {
        name: 'Rooftop Tank Decontamination',
        location: 'Deira, Dubai',
        stages: [
          { label: 'Before', note: 'Algae buildup, contamination risk' },
          { label: 'In Progress', note: 'Full draining and scrubbing' },
          { label: 'After', note: 'Clean, disinfected tank' },
        ],
      },
      {
        name: 'Villa Underground Tank Service',
        location: 'Al Barsha, Dubai',
        stages: [
          { label: 'Before', note: 'Sediment buildup, odour issue' },
          { label: 'In Progress', note: 'Sediment removal & treatment' },
          { label: 'After', note: 'Safe, clean water supply' },
        ],
      },
    ],
  },
  {
    title: 'Water Heater Services',
    slug: 'water-heater',
    description: 'Installation, replacement, repair, and maintenance of all water heating systems.',
    projects: [
      {
        name: 'Water Heater Replacement',
        location: 'JLT, Dubai',
        stages: [
          { label: 'Before', note: 'Old unit, no hot water' },
          { label: 'In Progress', note: 'Safe removal and fitting' },
          { label: 'After', note: 'New unit, reliable hot water' },
        ],
      },
      {
        name: 'Commercial Boiler Service',
        location: 'Business Bay, Dubai',
        stages: [
          { label: 'Before', note: 'Inefficient, overworked boiler' },
          { label: 'In Progress', note: 'Full service and inspection' },
          { label: 'After', note: 'Optimised performance restored' },
        ],
      },
    ],
  },
  {
    title: 'Renovation & Refurbishment',
    slug: 'renovation-refurbishment',
    description: 'Complete property transformation — bathrooms, kitchens, flooring, and full fit-out.',
    projects: [
      {
        name: 'Full Bathroom Renovation',
        location: 'Mirdif, Dubai',
        stages: [
          { label: 'Before', note: 'Outdated tiles, worn fittings' },
          { label: 'In Progress', note: 'Demolition and new tiling' },
          { label: 'After', note: 'Modern, fully renovated bathroom' },
        ],
      },
      {
        name: 'Kitchen Refurbishment',
        location: 'Downtown Dubai',
        stages: [
          { label: 'Before', note: 'Old cabinets, worn surfaces' },
          { label: 'In Progress', note: 'Cabinetry and countertop work' },
          { label: 'After', note: 'Brand new kitchen finish' },
        ],
      },
    ],
  },
]

export default function OurWorkSection() {
  return (
    <section className="bg-[#F5F7F9] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 lg:space-y-28">

        {services.map((service) => (
          <div key={service.slug}>

            {/* Service heading */}
            <div className="mb-10">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-5 border-b border-gray-200">
                <div>
                  <span className="type-label text-[#1E817C] inline-flex items-center gap-2 mb-3">
                    <span className="block w-4 h-px bg-[#1E817C]" />
                    {service.title}
                  </span>
                  <h2 className="type-section text-[#0F172A]">{service.title}</h2>
                  <p className="type-body text-[#64748B] mt-2 max-w-xl">{service.description}</p>
                </div>
                <Link
                  href={`/services/${service.slug}`}
                  className="type-button text-[#1E817C] hover:text-[#153063] transition-colors inline-flex items-center gap-1.5 flex-shrink-0"
                >
                  View Service
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Projects */}
            <div className="space-y-6">
              {service.projects.map((project, pi) => (
                <div key={pi} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-transparent hover:border-[#1E817C]/15 hover:shadow-md transition-all">

                    {/* Project meta */}
                    <div className="px-6 py-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <h3 className="type-card text-[#0F172A]">{project.name}</h3>
                      <span className="type-caption text-[#64748B] flex items-center gap-1.5 flex-shrink-0">
                        <svg className="w-3.5 h-3.5 text-[#1E817C]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                        </svg>
                        {project.location}
                      </span>
                    </div>

                    {/* 3-stage image grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-gray-100">
                      {project.stages.map((stage, stageIdx) => (
                        <div
                          key={stageIdx}
                          className="relative aspect-video"
                          style={{ background: stageStyles[stageIdx].gradient }}
                        >
                          {/* Stage badge */}
                          <div className="absolute top-3 left-3 z-10">
                            <span className={`type-label inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full ${stageStyles[stageIdx].badge}`}>
                              <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${stageStyles[stageIdx].dot}`} />
                              {stage.label}
                            </span>
                          </div>

                          {/* Stage note */}
                          <div className="absolute bottom-0 left-0 right-0 px-3 py-2.5 bg-gradient-to-t from-black/50 to-transparent">
                            <p className="type-caption text-white/80 leading-snug">{stage.note}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Add-photo hint — remove when real photos are added */}
                    <div className="px-6 py-3 border-t border-gray-100 flex items-center gap-2">
                      <svg className="w-3.5 h-3.5 text-[#1E817C]/50" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                      </svg>
                      <span className="type-caption text-[#94A3B8]">Project photos coming soon</span>
                    </div>

                </div>
              ))}
            </div>

          </div>
        ))}

      </div>
    </section>
  )
}
