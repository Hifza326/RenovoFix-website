'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export default function PageAnimations() {
  const pathname = usePathname()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return
          const el = target as HTMLElement
          el.style.opacity = '1'
          el.style.transform = 'none'
          observer.unobserve(el)
        })
      },
      { threshold: 0.05, rootMargin: '0px 0px -30px 0px' }
    )

    const run = () => {
      const els = Array.from(
        document.querySelectorAll<HTMLElement>('main section > div:not([aria-hidden])')
      )
      els.forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight) return
        el.style.opacity = '0'
        el.style.transform = 'translateY(24px)'
        el.style.transition =
          'opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1), transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)'
        observer.observe(el)
      })
    }

    const raf = requestAnimationFrame(run)
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [pathname])

  return null
}
