interface RevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: 'up' | 'left' | 'right' | 'none'
}

const directionClass = {
  up: 'reveal-up',
  left: 'reveal-left',
  right: 'reveal-right',
  none: 'reveal-none',
} as const

export function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: RevealProps) {
  return (
    <div
      className={`reveal-on-scroll ${directionClass[direction]} ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  )
}
