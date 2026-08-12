import Image from 'next/image'
import { Reveal } from './reveal'

export function Partnership() {
  return (
    <section id="services" className="relative flex min-h-[28rem] w-full flex-col items-center justify-center overflow-hidden py-16 md:min-h-[32rem] md:py-24 mb-16 md:mb-24">
      <Image
        src="/Photos/design7.jpg"
        alt="Arrière-plan section collaboration"
        fill
        sizes="100vw"
        className="object-cover object-center grayscale"
      />
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 px-6">
        <Reveal direction="up" delay={0}>
          <div className="w-full max-w-lg rounded-3xl bg-white px-8 py-16 text-center md:px-16 md:py-20">
            {/* Red top accent */}
            <span
              className="mx-auto mb-8 block h-[3px] w-10"
              style={{ background: 'var(--red)' }}
              aria-hidden
            />
            <h2 className="font-serif text-[clamp(2.25rem,4vw,3.25rem)] font-normal leading-[1.1] tracking-tight text-black text-balance">
              Une collaboration artistique
            </h2>

            <p
              aria-hidden="true"
              className="my-8 font-serif text-2xl text-black/20"
            >
              
            </p>

            <p className="mx-auto max-w-xs text-pretty text-base leading-relaxed text-black/55">
              De notre première discussion à la livraison de votre galerie, le processus est collaboratif et personnel
            </p>

            <a
              href="#contact"
              className="group mt-10 inline-flex items-center gap-2 rounded-full border border-black px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-black transition-all duration-300 hover:border-[var(--red)] hover:text-[var(--red)]"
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
