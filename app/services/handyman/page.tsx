import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import FAQAccordion from '../../components/FAQAccordion'

export const metadata: Metadata = {
  title: 'Handyman Services Dubai | Repairs, Installations & Assembly | RenovoFix',
  description:
    'Professional handyman services for homes, apartments, villas, and offices across Dubai. Furniture assembly, mounting, carpentry, curtain installation, and more. Same-day response.',
}

/* ─── Data ─────────────────────────────────────────────────────────────── */

const benefits = [
  'Save time and effort',
  'Professional workmanship',
  'Safe installations and repairs',
  'Access to the right tools',
  'Improved property appearance',
  'Convenient one-stop solution',
]

const handymanServices = [
  {
    title: 'Hanging & Mounting Services',
    description:
      'Our technicians safely install mirrors, artwork, wall décor, TVs, shelves, and other mounted fixtures while ensuring proper alignment and secure installation.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 13.5V3.75m0 9.75a1.5 1.5 0 0 1 0 3m0-3a1.5 1.5 0 0 0 0 3m0 3.75V16.5m12-3V3.75m0 9.75a1.5 1.5 0 0 1 0 3m0-3a1.5 1.5 0 0 0 0 3m0 3.75V16.5m-6-9V3.75m0 3.75a1.5 1.5 0 0 1 0 3m0-3a1.5 1.5 0 0 0 0 3m0 9.75V10.5" />
      </svg>
    ),
  },
  {
    title: 'Shelving Installation',
    description:
      'Whether you need additional storage or decorative shelving, we provide professional shelf installation services for homes and offices.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
      </svg>
    ),
  },
  {
    title: 'Curtain & Blind Installation',
    description:
      'We install curtain rods, blinds, and window accessories with precision to achieve a clean and professional finish.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 4.5h14.25M3 9h9.75M3 13.5h5.25m5.25-.75L17.25 9m0 0L21 12.75M17.25 9v12" />
      </svg>
    ),
  },
  {
    title: 'Furniture Assembly',
    description:
      'Our team assembles furniture efficiently and correctly, including beds, wardrobes, cabinets, desks, tables, and other household furnishings.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 7.125C2.25 6.504 2.754 6 3.375 6h6c.621 0 1.125.504 1.125 1.125v3.75c0 .621-.504 1.125-1.125 1.125h-6a1.125 1.125 0 0 1-1.125-1.125v-3.75ZM14.25 8.625c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125v8.25c0 .621-.504 1.125-1.125 1.125h-5.25a1.125 1.125 0 0 1-1.125-1.125v-8.25ZM3.75 16.125c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125h-5.25a1.125 1.125 0 0 1-1.125-1.125v-2.25Z" />
      </svg>
    ),
  },
  {
    title: 'Carpentry & Repair Work',
    description:
      'We handle a wide range of carpentry repairs, including doors, windows, locks, hinges, cupboards, drawers, and other wooden fixtures.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75a4.5 4.5 0 0 1-4.884 4.484c-1.076-.091-2.264.071-2.95.904l-7.152 8.684a2.548 2.548 0 1 1-3.586-3.586l8.684-7.152c.833-.686.995-1.874.904-2.95a4.5 4.5 0 0 1 6.336-4.486l-3.276 3.276a3.004 3.004 0 0 0 2.25 2.25l3.276-3.276c.256.565.398 1.192.398 1.852Z" />
      </svg>
    ),
  },
  {
    title: 'Appliance Installation',
    description:
      'From televisions and washing machines to wall-mounted accessories and household equipment, our technicians ensure safe and proper installation.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      </svg>
    ),
  },
]

const warningSigns = [
  'Damaged doors or cabinets',
  'Loose fixtures or fittings',
  'Furniture requiring assembly',
  'Shelves or décor that need installation',
  'Minor carpentry repairs',
  'Home improvement projects',
  'Appliance installation requirements',
  'Multiple maintenance tasks around the property',
]

const handymanBenefits = [
  {
    title: 'Time-Saving Solutions',
    description: 'Our technicians complete tasks efficiently, allowing you to focus on your daily priorities.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
  },
  {
    title: 'Professional Tools & Equipment',
    description: 'We arrive fully equipped with the necessary tools to complete a wide range of repairs and installations.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75a4.5 4.5 0 0 1-4.884 4.484c-1.076-.091-2.264.071-2.95.904l-7.152 8.684a2.548 2.548 0 1 1-3.586-3.586l8.684-7.152c.833-.686.995-1.874.904-2.95a4.5 4.5 0 0 1 6.336-4.486l-3.276 3.276a3.004 3.004 0 0 0 2.25 2.25l3.276-3.276c.256.565.398 1.192.398 1.852Z" />
      </svg>
    ),
  },
  {
    title: 'Quality Workmanship',
    description: 'Our experienced technicians ensure every task is completed safely, accurately, and professionally.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
      </svg>
    ),
  },
  {
    title: 'One Technician, Multiple Tasks',
    description: 'Instead of hiring different contractors for various jobs, our handyman services provide a convenient all-in-one solution.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
      </svg>
    ),
  },
  {
    title: 'Cost-Effective Maintenance',
    description: 'Addressing small issues early helps prevent larger and more expensive repairs later.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5z" />
      </svg>
    ),
  },
  {
    title: 'Peace of Mind',
    description: 'Professional workmanship ensures your repairs and installations are completed correctly the first time.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" />
      </svg>
    ),
  },
]

const whyChoose = [
  {
    title: 'Skilled Technicians',
    description: 'Experienced professionals trained to handle a wide variety of maintenance and repair tasks.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: 'Fast Response',
    description: 'Prompt scheduling and reliable service across Dubai.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    title: 'Attention to Detail',
    description: 'Every project is completed with care, precision, and professionalism.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
      </svg>
    ),
  },
  {
    title: 'Transparent Pricing',
    description: 'Clear quotations with no hidden costs.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5z" />
      </svg>
    ),
  },
  {
    title: 'Reliable Results',
    description: 'We focus on delivering long-lasting solutions rather than temporary fixes.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
  },
  {
    title: 'Complete Property Solutions',
    description: 'Access handyman, plumbing, electrical, AC, painting, and renovation services through one trusted provider.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
      </svg>
    ),
  },
]

const faqs = [
  {
    question: 'What handyman services do you provide?',
    answer:
      'We offer furniture assembly, shelving installation, TV mounting, curtain installation, carpentry repairs, appliance installation, and general property maintenance.',
  },
  {
    question: 'Can a handyman handle multiple tasks in one visit?',
    answer:
      'Yes. Our technicians can complete multiple repair and installation tasks during the same appointment whenever possible.',
  },
  {
    question: 'Do you provide handyman services for offices?',
    answer:
      'Yes. We provide handyman solutions for residential, commercial, and office environments.',
  },
  {
    question: 'Do I need to provide tools or equipment?',
    answer:
      'No. Our technicians arrive fully equipped with the tools required for the job.',
  },
  {
    question: 'Can you assist with small home improvement projects?',
    answer:
      'Yes. We can help with a variety of repair, installation, and improvement tasks around your property.',
  },
]

/* ─── Page ──────────────────────────────────────────────────────────────── */

export default function HandymanServicesPage() {
  return (
    <>
      <Navbar />
      <main>

        {/* ── 1. Hero ──────────────────────────────────────── */}
        <section className="bg-[#153063] pt-32 pb-20 overflow-hidden relative">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 60% 50%, rgba(30,129,124,0.08) 0%, transparent 65%)' }} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-5">
                  <span className="block w-4 h-px bg-[#1E817C]" />
                  Handyman Services
                </span>
                <h1 className="type-hero text-white mb-5">
                  Professional Handyman Services in Dubai
                </h1>
                <p className="type-nav text-[#1E817C] mb-5 tracking-wide">
                  Home Repairs&nbsp;&nbsp;•&nbsp;&nbsp;Installations&nbsp;&nbsp;•&nbsp;&nbsp;Carpentry&nbsp;&nbsp;•&nbsp;&nbsp;Furniture Assembly&nbsp;&nbsp;•&nbsp;&nbsp;Property Maintenance
                </p>
                <p className="type-body-lg text-white/60 mb-10 leading-relaxed max-w-xl">
                  RenovoFix provides reliable handyman services for homes, apartments, villas, offices, and commercial properties across Dubai. Whether you need help with everyday repairs, installations, furniture assembly, or general property maintenance, our experienced technicians deliver efficient and professional solutions with attention to detail and quality workmanship.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/contact" className="type-button inline-flex items-center justify-center gap-2 bg-[#1E817C] hover:bg-[#186e69] text-white px-8 py-4 rounded-full transition-colors">
                    Book a Service
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" /></svg>
                  </Link>
                  <Link href="/contact" className="type-button inline-flex items-center justify-center gap-2 border border-white/25 hover:border-white/50 text-white px-8 py-4 rounded-full transition-colors">
                    Get a Free Quote
                  </Link>
                </div>
              </div>

              <div className="relative mt-8 lg:mt-0">
                <div className="relative rounded-2xl overflow-hidden aspect-video lg:aspect-[4/3] shadow-2xl">
                  <Image
                    src="/Handyman.png"
                    alt="Professional handyman service technician"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <div aria-hidden="true" className="absolute -bottom-4 -right-4 w-28 h-28 rounded-2xl bg-[#1E817C]/20 -z-10" />
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. Why Professional Handyman Services Matter ─── */}
        <section className="bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">
              <div>
                <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-5">
                  <span className="block w-4 h-px bg-[#1E817C]" />
                  Why It Matters
                </span>
                <h2 className="type-section text-[#0F172A] mb-5">Why Professional Handyman Services Matter</h2>
                <p className="type-body-lg text-[#64748B] leading-relaxed">
                  Property maintenance often involves a variety of small repairs and installations that require the right tools, skills, and experience. Hiring a professional handyman helps ensure tasks are completed safely, efficiently, and to a high standard, saving you time and avoiding costly mistakes.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {benefits.map((b) => (
                  <div key={b} className="flex items-center gap-3 bg-[#F5F7F9] rounded-xl px-4 py-3.5">
                    <span className="w-5 h-5 rounded-full bg-[#1E817C]/15 flex-shrink-0 flex items-center justify-center">
                      <svg className="w-3 h-3 text-[#1E817C]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
                      </svg>
                    </span>
                    <span className="type-body text-[#0F172A]">{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── 3. Our Handyman Services ─────────────────────── */}
        <section className="bg-[#F5F7F9] py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-4">
                <span className="block w-4 h-px bg-[#1E817C]" />
                What We Offer
                <span className="block w-4 h-px bg-[#1E817C]" />
              </span>
              <h2 className="type-section text-[#0F172A] max-w-lg mx-auto">Our Handyman Services</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {handymanServices.map((svc) => (
                <div key={svc.title} className="bg-white rounded-2xl p-7 shadow-sm border border-transparent hover:border-[#1E817C]/15 hover:shadow-md transition-all group flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-[#1E817C]/10 group-hover:bg-[#1E817C] flex items-center justify-center text-[#1E817C] group-hover:text-white transition-colors mb-5">
                    {svc.icon}
                  </div>
                  <h3 className="type-card text-[#0F172A] mb-3">{svc.title}</h3>
                  <p className="type-body text-[#64748B] leading-relaxed flex-1">{svc.description}</p>
                  <Link href="/contact" className="mt-5 type-button text-[#1E817C] hover:text-[#153063] transition-colors inline-flex items-center gap-1">
                    Book This Service
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" /></svg>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. Signs You Need a Professional Handyman ────── */}
        <section className="bg-[#153063] py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl mb-12">
              <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-4">
                <span className="block w-4 h-px bg-[#1E817C]" />
                When to Call Us
              </span>
              <h2 className="type-section text-white mb-4">Signs You Need a Professional Handyman</h2>
              <p className="type-body text-white/55 leading-relaxed">You may benefit from handyman services if you have any of the following around your property.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {warningSigns.map((sign) => (
                <div key={sign} className="flex items-start gap-3 bg-white/[0.06] border border-white/10 rounded-2xl px-5 py-4 hover:bg-white/[0.10] transition-colors">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#1E817C]/20 flex-shrink-0 flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 text-[#1E817C]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495ZM10 5a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 10 5Zm0 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="type-body text-white/70 leading-snug">{sign}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 5. Benefits of Hiring a Professional Handyman ── */}
        <section className="bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-4">
                <span className="block w-4 h-px bg-[#1E817C]" />
                Why Hire a Pro
                <span className="block w-4 h-px bg-[#1E817C]" />
              </span>
              <h2 className="type-section text-[#0F172A] max-w-lg mx-auto">Benefits of Hiring a Professional Handyman</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {handymanBenefits.map((item) => (
                <div key={item.title} className="group bg-[#F5F7F9] rounded-2xl p-7 hover:bg-white hover:shadow-md border border-transparent hover:border-[#1E817C]/15 transition-all">
                  <div className="w-11 h-11 rounded-xl bg-[#1E817C]/10 group-hover:bg-[#1E817C] flex items-center justify-center text-[#1E817C] group-hover:text-white transition-colors mb-5">
                    {item.icon}
                  </div>
                  <h3 className="type-card text-[#0F172A] mb-2">{item.title}</h3>
                  <p className="type-body text-[#64748B] leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 6. Why Choose RenovoFix ──────────────────────── */}
        <section className="bg-[#F5F7F9] py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-4">
                <span className="block w-4 h-px bg-[#1E817C]" />
                Why RenovoFix
                <span className="block w-4 h-px bg-[#1E817C]" />
              </span>
              <h2 className="type-section text-[#0F172A] max-w-lg mx-auto">Why Choose RenovoFix for Handyman Services</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyChoose.map((item) => (
                <div key={item.title} className="group bg-white rounded-2xl p-7 shadow-sm border border-transparent hover:border-[#1E817C]/15 hover:shadow-md transition-all">
                  <div className="w-11 h-11 rounded-xl bg-[#1E817C]/10 group-hover:bg-[#1E817C] flex items-center justify-center text-[#1E817C] group-hover:text-white transition-colors mb-5">
                    {item.icon}
                  </div>
                  <h3 className="type-card text-[#0F172A] mb-2">{item.title}</h3>
                  <p className="type-body text-[#64748B] leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 7. FAQ ────────────────────────────────────────── */}
        <section className="bg-white py-20 lg:py-28">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-4">
                <span className="block w-4 h-px bg-[#1E817C]" />
                FAQ
                <span className="block w-4 h-px bg-[#1E817C]" />
              </span>
              <h2 className="type-section text-[#0F172A]">Frequently Asked Questions</h2>
            </div>
            <FAQAccordion items={faqs} />
          </div>
        </section>

        {/* ── 8. Final CTA ──────────────────────────────────── */}
        <section className="bg-[#153063] py-20 lg:py-28 relative overflow-hidden">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(30,129,124,0.10) 0%, transparent 65%)' }} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
            <h2 className="type-section text-white mb-4 max-w-xl mx-auto">
              Reliable Handyman Solutions for Every Property
            </h2>
            <p className="type-body-lg text-white/55 max-w-lg mx-auto mb-10">
              Whether you need repairs, installations, furniture assembly, or general maintenance, RenovoFix is ready to help.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className="type-button inline-flex items-center justify-center gap-2 bg-[#1E817C] hover:bg-[#186e69] text-white px-8 py-4 rounded-full transition-colors">
                Book a Service
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" /></svg>
              </Link>
              <Link href="/contact" className="type-button inline-flex items-center justify-center gap-2 border border-white/25 hover:border-white/50 text-white px-8 py-4 rounded-full transition-colors">
                Get a Free Quote
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
