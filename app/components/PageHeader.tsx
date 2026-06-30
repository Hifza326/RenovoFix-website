import Image from 'next/image'

interface PageHeaderProps {
  label: string
  heading: string
  subheading?: string
  image?: string
}

export default function PageHeader({ label, heading, subheading, image }: PageHeaderProps) {
  return (
    <section className="relative bg-[#153063] pt-24 pb-16 overflow-hidden">
      {image && (
        <>
          <Image src={image} alt="" fill className="object-cover object-left sm:object-center" priority aria-hidden="true" />
          <div aria-hidden="true" className="absolute inset-0 bg-[#153063]/80" />
        </>
      )}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <span className="type-label inline-flex items-center gap-2 text-[#1E817C] mb-4">
          <span className="block w-4 h-px bg-[#1E817C]" />
          {label}
        </span>
        <h1 className="type-section text-white max-w-xl">{heading}</h1>
        {subheading && (
          <p className="type-body-lg text-white/50 mt-4 max-w-lg">{subheading}</p>
        )}
      </div>
    </section>
  )
}
