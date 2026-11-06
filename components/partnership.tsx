import Image from 'next/image'
import { Reveal } from './reveal'

export function Partnership() {
  return (
    <section
      id="services"
      className="section-deferred relative flex min-h-[42rem] md:min-h-[50rem] lg:min-h-[56rem] w-full flex-col items-center justify-end overflow-hidden pb-20 pt-24 md:pb-28 md:pt-36 mb-16 md:mb-24"
    >
      <Image
        src="/Photos/design7.jpeg"
        alt="Arrière-plan section collaboration"
        fill
        loading="lazy"
        sizes="100vw"
        className="object-cover object-top grayscale"
      />
      <div className="absolute inset-0 bg-black/35" />

      <div className="relative z-10 px-6">
        <Reveal direction="up" delay={0}>
          <div className="w-full max-w-lg rounded-3xl bg-white px-8 py-8 text-center md:px-14 md:py-10 shadow-2xl">
            {/* Red top accent */}
            <span
              className="mx-auto mb-5 block h-[3px] w-10"
              style={{ background: 'var(--red)' }}
              aria-hidden
            />
            <h2 className="font-serif text-[clamp(2rem,3.5vw,2.75rem)] font-normal leading-[1.15] tracking-tight text-black text-balance">
              Une collaboration artistique
            </h2>

            <p className="mt-4 mx-auto max-w-xs text-pretty text-sm leading-relaxed text-black/55 md:text-base">
              De notre première discussion à la livraison de votre galerie, le processus est collaboratif et personnel
            </p>

            <a
              href="#contact"
              className="group mt-6 inline-flex items-center gap-2 rounded-full border border-black px-6 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-black transition-all duration-300 hover:border-[var(--red)] hover:text-[var(--red)]"
            >
              Démarrer un projet
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
