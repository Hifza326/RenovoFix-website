'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'
const services = [
  {
    title: 'AC Services',
    description: 'Complete cooling solutions from installation to maintenance.',
    href: '/services/ac-services',
    image: '/AC.png',
  },
  {
    title: 'Plumbing',
    description: 'Reliable repairs and maintenance for every plumbing need.',
    href: '/services/plumbing',
    image: '/Plumbing.png',
  },
  {
    title: 'Electrical',
    description: 'Safe, efficient, and professional electrical services.',
    href: '/services/electrical',
    image: '/Electrical.png',
  },
  {
    title: 'Handyman',
    description: 'Skilled support for repairs, installations, and improvements.',
    href: '/services/handyman',
    image: '/Handyman.png',
  },
  {
    title: 'Painting',
    description: 'High-quality finishes for interiors and exteriors.',
    href: '/services/painting',
    image: '/Painting.png',
  },
  {
    title: 'Water Tank Cleaning',
    description: 'Clean, safe, and hygienic water storage solutions.',
    href: '/services/water-tank-cleaning',
    image: '/Water Tank.png',
  },
  {
    title: 'Water Heater Services',
    description: 'Reliable hot water solutions for every property.',
    href: '/services/water-heater',
    image: '/Water Heater.png',
  },
  {
    title: 'Renovation & Flooring',
    description: 'Transform and upgrade your property with renovation, refurbishment, and professional flooring solutions.',
    href: '/services/renovation-refurbishment',
    image: '/Flooring.png',
  },
  {
    title: 'Annual Maintenance Contracts',
    description: 'Proactive maintenance and priority support year-round.',
    href: '/annual-contracts',
    image: '/Annual.png',
  },
]

const circleVariants = [
  { top: '-40px', right: '-30px', left: 'auto',  bottom: 'auto'  },
  { top: 'auto',  right: 'auto',  left: '-30px', bottom: '-40px' },
  { top: '-30px', right: 'auto',  left: '-20px', bottom: 'auto'  },
  { top: 'auto',  right: '-20px', left: 'auto',  bottom: '-30px' },
  { top: '-40px', right: '-40px', left: 'auto',  bottom: 'auto'  },
  { top: 'auto',  right: 'auto',  left: '-40px', bottom: '-20px' },
  { top: '-20px', right: '-30px', left: 'auto',  bottom: 'auto'  },
  { top: 'auto',  right: 'auto',  left: '-20px', bottom: '-40px' },
  { top: '-30px', right: '-30px', left: 'auto',  bottom: 'auto'  },
]

export default function ServicesSection() {
  const trackRef = useRef<HTMLDivElement>(null)

  function advance(dir: 'prev' | 'next') {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('[data-card]')
    const step = (card?.offsetWidth ?? 320) + 24
    el.scrollBy({ left: dir === 'next' ? step : -step, behavior: 'smooth' })
  }

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <h2 className="type-section text-[#0F172A] text-center mb-12">
          Our Professional Home Maintenance
          <br className="hidden lg:block" /> Services Include
        </h2>

        <div className="relative">

          <button
            onClick={() => advance('prev')}
            aria-label="Previous services"
            className="hidden lg:flex absolute -left-5 top-[calc(50%-20px)] z-10
                       w-10 h-10 bg-white border border-gray-200 rounded-full shadow-sm
                       items-center justify-center text-[#0F172A]
                       hover:border-[#1E817C] hover:text-[#1E817C] transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>

          <button
            onClick={() => advance('next')}
            aria-label="Next services"
            className="hidden lg:flex absolute -right-5 top-[calc(50%-20px)] z-10
                       w-10 h-10 bg-white border border-gray-200 rounded-full shadow-sm
                       items-center justify-center text-[#0F172A]
                       hover:border-[#1E817C] hover:text-[#1E817C] transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>

          <div
            ref={trackRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-2"
            style={{ scrollSnapType: 'x mandatory' }}
          >
            {services.map((service, i) => (
              <div
                key={service.href}
                data-card=""
                className="flex-shrink-0 flex flex-col bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
                style={{
                  width: 'calc((100% - 48px) / 3)',
                  minWidth: '280px',
                  scrollSnapAlign: 'start',
                }}
              >
                {/* Image */}
                <div className="h-48 flex-shrink-0 relative overflow-hidden">
                  {service.image ? (
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div
                      className="absolute inset-0"
                      style={{
                        background: 'linear-gradient(135deg, #0d1e3d 0%, #153063 55%, #1a3d72 100%)',
                      }}
                    >
                      <div
                        aria-hidden="true"
                        className="absolute w-40 h-40 rounded-full bg-[#1E817C]/15"
                        style={circleVariants[i]}
                      />
                    </div>
                  )}
                </div>

                {/* Card body */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="type-card text-[#0F172A] mb-3">{service.title}</h3>
                  <p className="type-body text-[#64748B] mb-6 flex-1 line-clamp-3">
                    {service.description}
                  </p>
                  <div className="flex gap-3">
                    <Link
                      href="/contact"
                      className="type-button flex-1 inline-flex items-center justify-center
                                 bg-[#153063] hover:bg-[#1E817C] text-white
                                 px-4 py-2.5 rounded-full transition-colors"
                    >
                      Book
                    </Link>
                    <Link
                      href={service.href}
                      className="type-button flex-1 inline-flex items-center justify-center
                                 border border-[#153063] text-[#153063]
                                 hover:bg-[#153063] hover:text-white
                                 px-4 py-2.5 rounded-full transition-colors"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
