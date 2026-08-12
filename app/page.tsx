import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Portfolio } from '@/components/portfolio'
import { PortfolioCategoryProvider } from '@/components/portfolio-category-provider'
import { CuratedVows } from '@/components/curated-vows'
import { Partnership } from '@/components/partnership'
import { About } from '@/components/about'
import { Testimonials } from '@/components/testimonials'
import { Contact } from '@/components/contact'
import { SiteFooter } from '@/components/site-footer'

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
