import Image from 'next/image'
import { Reveal } from './reveal'

const stats = [
  { value: '3', label: "Ans d'expérience" },
  { value: '40+', label: 'Projets livrés' },
  { value: '2', label: 'Métiers, une vision' },
]

export function About() {
  return (
    <section id="apropos" className="bg-white px-6 pb-16 md:pb-24">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">

        {/* Portrait */}
        <Reveal className="lg:col-span-5" direction="left" delay={0}>
          <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
            <Image
              src="/images/portrait.png"
              alt="Portrait de Jean Hanniel, photographe et designer graphique"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover grayscale transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            />
            {/* Red bottom bar */}
            <span
              className="absolute bottom-0 left-0 h-1 w-0 transition-all duration-700 ease-out group-hover:w-full"
              style={{ background: 'var(--red)' }}
              aria-hidden
            />
          </div>
        </Reveal>

        {/* Text */}
        <div className="flex flex-col justify-center lg:col-span-7">

          <Reveal direction="up" delay={0}>
            <p className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-black/30">
              <span className="h-px w-6" style={{ background: 'var(--red)' }} />
              À propos
            </p>
          </Reveal>

          <Reveal direction="up" delay={100}>
            <h2 className="font-serif text-4xl font-medium leading-tight text-balance text-black lg:text-5xl">
              Une double sensibilité, entre l&apos;objectif et la grille
              typographique.
            </h2>
          </Reveal>

          <Reveal direction="up" delay={200}>
            <div className="mt-8 space-y-5 text-pretty leading-relaxed text-black/55">
              <p>
                Je m&apos;appelle Jean Hanniel. Photographe de formation et
                designer par passion, je navigue entre ces deux disciplines pour
                donner aux marques et aux gens une image cohérente et sincère.
              </p>
              <p>
                Chaque projet commence par une conversation, une intention.
                Qu&apos;il s&apos;agisse de capturer la lumière d&apos;un mariage
                ou de dessiner l&apos;identité d&apos;une maison de créateurs, je
                cherche la justesse plutôt que l&apos;effet.
              </p>
            </div>
          </Reveal>

          {/* Stats */}
          <Reveal direction="up" delay={300}>
            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-black/8 pt-8">
              {stats.map((s, i) => (
                <div key={s.label} className="group">
                  <dt
                    className="font-serif text-4xl font-medium transition-colors duration-300"
                    style={{ color: i === 0 ? 'var(--red)' : 'oklch(0.08 0 0)' }}
                  >
                    {s.value}
                  </dt>
                  <dd className="mt-2 text-xs uppercase tracking-[0.15em] text-black/40">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
