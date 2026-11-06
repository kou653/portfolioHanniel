import { Reveal } from './reveal'

export function Contact() {
  return (
    <section id="contact" className="section-deferred bg-white py-24 text-black md:py-32">
      <div className="mx-auto max-w-4xl px-6 text-center md:px-8">
        
        <Reveal direction="up" delay={0}>
          <p className="flex items-center justify-center gap-3 text-xs uppercase tracking-[0.3em] text-black/30">
            <span className="h-px w-6" style={{ background: 'var(--red)' }} />
            Contact
            <span className="h-px w-6" style={{ background: 'var(--red)' }} />
          </p>
        </Reveal>

        <Reveal direction="up" delay={100}>
          <h2 className="mt-8 font-serif text-4xl font-normal leading-tight text-balance text-black md:text-5xl lg:text-6xl">
            Un projet en tête ?
            <br />
            <span className="italic">Parlons-en.</span>
          </h2>
        </Reveal>

        <Reveal direction="up" delay={200}>
          <p className="mx-auto mt-6 max-w-lg text-pretty text-base leading-relaxed text-black/55">
            Qu&apos;il s&apos;agisse d&apos;immortaliser un moment précieux ou de concevoir l&apos;identité de votre marque, je suis disponible pour en discuter.
          </p>
        </Reveal>

        <Reveal direction="up" delay={300}>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="https://wa.me/2250702061051"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full items-center justify-center gap-3 rounded-full bg-[var(--red)] px-8 py-4 text-sm font-bold uppercase tracking-[0.1em] text-white shadow-lg transition-transform duration-300 hover:-translate-y-1 sm:w-auto"
            >
              Envoyer un message WhatsApp
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
