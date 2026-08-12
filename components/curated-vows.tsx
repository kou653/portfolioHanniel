import { Reveal } from './reveal'

export function CuratedVows() {
  return (
    <section className="bg-white">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 px-6 pt-24 pb-10 md:flex-row md:items-end md:justify-between md:px-8 md:pt-32 md:pb-12">
        <div className="max-w-xl">
          <Reveal direction="up" delay={0}>
            {/* Red label */}
            <p className="mb-4 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-black/30">
              <span className="h-px w-6" style={{ background: 'var(--red)' }} />
              Votre histoire, votre image
            </p>
          </Reveal>
          <Reveal direction="up" delay={100}>
            <h2 className="font-serif text-[clamp(2.5rem,4vw,3.25rem)] font-normal leading-tight tracking-tight text-black text-balance">
              Chaque histoire mérite une image à sa hauteur.
            </h2>
          </Reveal>
          <Reveal direction="up" delay={200}>
            <p className="mt-5 max-w-sm text-pretty text-base leading-relaxed text-black/50">
              Du premier échange à la livraison finale, je m&apos;engage à traduire
              votre vision avec justesse et sensibilité.
            </p>
          </Reveal>
        </div>

        <Reveal direction="right" delay={300}>
          <a
            href="#contact"
            className="group flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-black transition-colors duration-200 hover:text-[var(--red)]"
            style={{ '--red': 'oklch(0.47 0.22 27)' } as React.CSSProperties}
          >
            Travaillons ensemble
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
