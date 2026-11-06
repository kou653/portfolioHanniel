import dynamic from 'next/dynamic'
import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Portfolio } from '@/components/portfolio'
import { PortfolioCategoryProvider } from '@/components/portfolio-category-provider'
import { SiteFooter } from '@/components/site-footer'

const CuratedVows = dynamic(() =>
  import('@/components/curated-vows').then((m) => ({ default: m.CuratedVows })),
)
const About = dynamic(() =>
  import('@/components/about').then((m) => ({ default: m.About })),
)
const Partnership = dynamic(() =>
  import('@/components/partnership').then((m) => ({ default: m.Partnership })),
)
const Testimonials = dynamic(() =>
  import('@/components/testimonials').then((m) => ({ default: m.Testimonials })),
)
const Contact = dynamic(() =>
  import('@/components/contact').then((m) => ({ default: m.Contact })),
)

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <PortfolioCategoryProvider>
          <Hero />
          <Portfolio />
        </PortfolioCategoryProvider>
        <CuratedVows />
        <About />
        <Partnership />
        <Testimonials />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
