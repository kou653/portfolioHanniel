'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ComponentProps } from 'react'

type HomeLinkProps = Omit<ComponentProps<typeof Link>, 'href'> & {
  href?: ComponentProps<typeof Link>['href']
}

export function HomeLink({ href = '/', onClick, ...props }: HomeLinkProps) {
  const pathname = usePathname()

  return (
    <Link
      href={href}
      onClick={(event) => {
        if (pathname === '/') {
          event.preventDefault()
          window.scrollTo({ top: 0, behavior: 'smooth' })
          window.history.replaceState(null, '', '/')
        }
        onClick?.(event)
      }}
      {...props}
    />
  )
}
