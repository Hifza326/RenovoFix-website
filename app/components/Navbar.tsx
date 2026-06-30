'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

const serviceItems = [
  { label: 'AC Services',              href: '/services/ac-services' },
  { label: 'Plumbing',                 href: '/services/plumbing' },
  { label: 'Electrical Service',       href: '/services/electrical' },
  { label: 'Renovation & Refurbishment', href: '/services/renovation-refurbishment' },
  { label: 'Handyman',                 href: '/services/handyman' },
  { label: 'Painting Services',        href: '/services/painting' },
  { label: 'Water Heater Replacement', href: '/services/water-heater' },
  { label: 'Water Tank Cleaning',      href: '/services/water-tank-cleaning' },
]

const navLinks = [
  { label: 'Home',             href: '/' },
  { label: 'About Us',         href: '/about' },
  { label: 'Annual Contracts', href: '/annual-contracts' },
  { label: 'Our Work',         href: '/our-work' },
  { label: 'Contact',          href: '/contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen]         = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/Logo_H.svg"
              alt="RenovoFix"
              width={160}
              height={48}
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7">

            <Link href="/" className="type-nav text-[#0F172A] hover:text-[#1E817C] transition-colors">
              Home
            </Link>

            <Link href="/about" className="type-nav text-[#0F172A] hover:text-[#1E817C] transition-colors">
              About Us
            </Link>

            {/* Services dropdown */}
            <div className="relative group">
              <button className="type-nav flex items-center gap-1 text-[#0F172A] hover:text-[#1E817C] transition-colors py-1">
                Services
                <svg
                  className="w-3.5 h-3.5 mt-px transition-transform group-hover:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </button>

              {/* Dropdown panel */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 hidden group-hover:block">
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 py-2 min-w-[220px]">
                  {serviceItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="type-nav block px-4 py-2.5 text-[#0F172A] hover:bg-[#F5F7F9] hover:text-[#1E817C] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Remaining links */}
            {navLinks.slice(2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="type-nav text-[#0F172A] hover:text-[#1E817C] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+971566371078"
              className="type-nav text-[#153063] hover:text-[#1E817C] transition-colors"
            >
              Call Us
            </a>
            <a
              href="#book"
              className="type-button bg-[#153063] hover:bg-[#1E817C] text-white px-5 py-2.5 rounded-full transition-colors"
            >
              Book a Service
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 rounded-md text-[#0F172A] hover:bg-gray-50 transition-colors"
            aria-label="Toggle navigation"
          >
            {menuOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 pb-5 pt-3">
          <nav className="flex flex-col mb-4">

            <Link
              href="/"
              className="type-nav block px-2 py-3 text-[#0F172A] hover:text-[#1E817C] border-b border-gray-50 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>

            <Link
              href="/about"
              className="type-nav block px-2 py-3 text-[#0F172A] hover:text-[#1E817C] border-b border-gray-50 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              About Us
            </Link>

            {/* Services accordion */}
            <div className="border-b border-gray-50">
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="type-nav flex items-center justify-between w-full px-2 py-3 text-[#0F172A] hover:text-[#1E817C] transition-colors"
              >
                Services
                <svg
                  className={`w-4 h-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </button>

              {servicesOpen && (
                <div className="bg-[#F5F7F9] rounded-lg mb-2 py-1">
                  {serviceItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="type-nav block px-4 py-2.5 text-[#0F172A] hover:text-[#1E817C] transition-colors"
                      onClick={() => { setMenuOpen(false); setServicesOpen(false) }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {navLinks.slice(2).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="type-nav block px-2 py-3 text-[#0F172A] hover:text-[#1E817C] border-b border-gray-50 last:border-0 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <a
            href="#book"
            className="type-button block w-full bg-[#153063] hover:bg-[#1E817C] text-white py-3 rounded-full text-center transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Book a Service
          </a>
        </div>
      )}
    </header>
  )
}
