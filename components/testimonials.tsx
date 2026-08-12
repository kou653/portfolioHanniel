import { Reveal } from './reveal'

const testimonials = [
  {
    quote:
      'Jean a su capturer l\u2019âme de notre mariage sans jamais s\u2019imposer. Les photos sont d\u2019une justesse rare — nous les regardons encore chaque semaine.',
    name: 'Camille & Théo',
    role: 'Mariage · Provence',
  },
  {
    quote:
      'Notre nouvelle identité de marque a tout changé. Jean a traduit une idée floue en un système visuel élégant et parfaitement cohérent.',
    name: 'Lucie Fontaine',
    role: 'Fondatrice, Maison Vela',
  },
  {
    quote:
      'Rare de trouver quelqu\u2019un qui maîtrise à la fois l\u2019image et le graphisme. Le résultat était limpide, du shooting produit au packaging final.',
    name: 'Marc Delaunay',
    role: 'Directeur, Atelier Sève',
  },
]

export function Testimonials() {
  return (
    <section id="temoignages" className="bg-black py-20 text-white lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        <Reveal direction="up" delay={0}>
          <p className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/30">
            <span className="h-px w-6 bg-white/30" />
            Témoignages
          </p>
        </Reveal>

        <Reveal direction="up" delay={100}>
          <h2 className="max-w-2xl font-serif text-4xl font-normal leading-tight text-balance text-white lg:text-5xl">
            Ce que disent celles et ceux avec qui j&apos;ai travaillé
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-0 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} direction="up" delay={i * 120}>
              <figure
                className="group flex flex-col border-t border-white/10 p-6 transition-colors duration-300 hover:border-white/30 md:p-8"
              >
                <span
                  className="font-serif text-5xl leading-none text-white/20"
                >
                  &ldquo;
                </span>
                <blockquote className="mt-4 flex-1 text-pretty leading-relaxed text-white/60 transition-colors duration-300 group-hover:text-white/80">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-3">
                  <span
                    className="h-px w-5 flex-shrink-0 bg-white/30 transition-all duration-300 group-hover:w-8"
                    aria-hidden
                  />
                  <div>
                    <p className="font-serif text-base text-white">{t.name}</p>
                    <p className="mt-0.5 text-xs uppercase tracking-[0.15em] text-white/35">
                      {t.role}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
