'use client'

import { useEffect, useRef, useState } from 'react'

interface RevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'left' | 'right' | 'none'
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const initial: React.CSSProperties = {
    opacity: 0,
    transform:
      direction === 'up'
        ? 'translateY(48px)'
        : direction === 'left'
          ? 'translateX(-48px)'
          : direction === 'right'
            ? 'translateX(48px)'
            : 'none',
  }

  const final: React.CSSProperties = {
    opacity: 1,
    transform: 'translate(0,0)',
  }

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...(visible ? final : initial),
        transition: `opacity 0.85s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.85s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}
