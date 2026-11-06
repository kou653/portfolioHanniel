import { Reveal } from './reveal'

const testimonials = [
  {
    quote:
      'J’ai particulièrement apprécié sa capacité à comprendre rapidement notre vision et à la traduire en propositions visuelles pertinentes.',
  },
  {
    quote:
      'Au-delà de la réalisation graphique, il apporte une véritable réflexion à chaque projet. Il ne se contente pas de créer quelque chose de beau, il cherche à donner du sens à chaque élément.',
  },
  {
    quote:
      'Rare Une expérience très satisfaisante du début à la fin. Il sait mettre à l’aise, guider naturellement et trouver les bons angles.',
  },
]

export function Testimonials() {
  return (
    <section id="temoignages" className="section-deferred bg-black py-20 text-white lg:py-32">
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
            <Reveal key={i} direction="up" delay={i * 120}>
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
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
