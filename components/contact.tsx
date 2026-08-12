import { Reveal } from './reveal'

export function Contact() {
  return (
    <section id="contact" className="bg-white py-24 text-black md:py-32">
      <div className="mx-auto max-w-4xl px-6 text-center md:px-8">
        
        <Reveal direction="up" delay={0}>
          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-black/10 bg-black/[0.03] shadow-sm">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-10 w-10 text-[var(--red)]"
              aria-hidden="true"
            >
              <path d="M12.031 0C5.383 0 0 5.383 0 12.031c0 2.128.553 4.195 1.604 6.012L.15 24l6.117-1.604A11.96 11.96 0 0012.031 24c6.648 0 12.031-5.383 12.031-12.031S18.679 0 12.031 0zm0 21.992c-1.802 0-3.562-.486-5.111-1.405l-.367-.217-3.799.997 1.015-3.704-.238-.378A9.957 9.957 0 012.039 12.03c0-5.526 4.495-10.02 10.02-10.02 5.524 0 10.018 4.494 10.018 10.02 0 5.526-4.494 10.021-10.018 10.021z" />
              <path d="M17.514 14.153c-.3-.15-1.774-.876-2.048-.976-.275-.101-.476-.15-.676.15-.2.301-.776.976-.951 1.176-.175.201-.35.226-.65.076a8.318 8.318 0 01-2.45-1.512 9.176 9.176 0 01-1.696-2.106c-.175-.3-.018-.462.132-.612.134-.134.301-.35.45-.525.15-.175.201-.301.301-.5.1-.201.05-.376-.025-.526-.075-.15-.676-1.628-.926-2.228-.244-.588-.493-.508-.676-.518-.175-.008-.376-.008-.576-.008-.2 0-.526.075-.801.375-.275.301-1.052 1.027-1.052 2.504s1.077 2.904 1.227 3.104c.15.201 2.115 3.229 5.122 4.529.716.31 1.274.495 1.71.634.717.228 1.368.196 1.884.119.58-.087 1.774-.726 2.024-1.427.25-.701.25-1.301.175-1.427-.074-.125-.274-.2-.574-.35z" />
            </svg>
          </div>
        </Reveal>

        <Reveal direction="up" delay={100}>
          <h2 className="font-serif text-4xl font-normal leading-tight text-balance text-black lg:text-5xl">
            Prêt à donner vie à votre projet ?
          </h2>
        </Reveal>

        <Reveal direction="up" delay={200}>
          <p className="mx-auto mt-6 max-w-lg text-pretty text-base leading-relaxed text-black/55">
            Qu&apos;il s&apos;agisse d&apos;immortaliser un moment précieux ou de concevoir l&apos;identité de votre marque, je suis disponible pour en discuter.
          </p>
        </Reveal>

        <Reveal direction="up" delay={300}>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {/* L'utilisateur devra remplacer 33600000000 par son numéro avec l'indicatif (ex: 33 pour la France) */}
            <a
              href="https://wa.me/33600000000"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full items-center justify-center gap-3 rounded-full bg-[var(--red)] px-8 py-4 text-sm font-bold uppercase tracking-[0.1em] text-white shadow-lg transition-transform duration-300 hover:-translate-y-1 sm:w-auto"
            >
              Envoyer un message WhatsApp
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
            
            {/* <a
              href="rkouassi372@gmail.com"
              className="group flex w-full items-center justify-center gap-3 rounded-full border border-black/20 bg-transparent px-8 py-4 text-sm font-bold uppercase tracking-[0.1em] text-black transition-all duration-300 hover:-translate-y-1 hover:border-black/40 hover:bg-black/5 sm:w-auto"
            >
              Me contacter par Email
            </a> */}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
