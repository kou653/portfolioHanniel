import { HomeLink } from './home-link'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-black text-white">
      {/* Red top line */}
      <div className="h-[3px] w-full" style={{ background: 'var(--red)' }} />

      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <HomeLink
              className="group flex items-center gap-2 font-bold uppercase tracking-[0.15em] text-white text-xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span
                className="h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-150"
                style={{ background: 'var(--red)' }}
                aria-hidden
              />
              JEAN HANNIEL
            </HomeLink>
            <p className="mt-3 max-w-xs text-pretty text-sm leading-relaxed text-white/40">
              Photographe &amp; designer graphique. Direction artistique, image
              et identité, depuis Abidjan, Côte d&apos;Ivoire.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {[
              { label: 'Accueil', href: '/', home: true },
              { label: 'À propos', href: '/#apropos' },
              { label: 'Services', href: '/#services' },
              { label: 'Contact', href: '/#contact' },
            ].map((item) =>
              item.home ? (
                <HomeLink
                  key={item.label}
                  href={item.href}
                  className="group relative text-white/40 transition-colors duration-200 hover:text-white"
                >
                  {item.label}
                  <span
                    className="absolute -bottom-0.5 left-0 h-px w-0 transition-all duration-300 group-hover:w-full"
                    style={{ background: 'var(--red)' }}
                    aria-hidden
                  />
                </HomeLink>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="group relative text-white/40 transition-colors duration-200 hover:text-white"
                >
                  {item.label}
                  <span
                    className="absolute -bottom-0.5 left-0 h-px w-0 transition-all duration-300 group-hover:w-full"
                    style={{ background: 'var(--red)' }}
                    aria-hidden
                  />
                </a>
              ),
            )}
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.15em] text-white/30 sm:flex-row">
          <p>© {year} Jean Hanniel Studio</p>
          <p>Conçu avec soin</p>
        </div>
      </div>
    </footer>
  )
}
