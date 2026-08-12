import Image from 'next/image'

const graphiqueStyle = {
  fontFamily: 'var(--font-display)',
  fontSize: 'clamp(3rem,10vw,8.5rem)',
  lineHeight: 0.92,
  WebkitTextStroke: 'clamp(1.5px,0.18vw,2.5px) #0a0a0a',
  color: 'transparent',
} as const

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-white">

      {/* ── Top label ── */}
      <p
        className="absolute top-[5.5rem] left-6 z-10 text-[0.65rem] font-sans uppercase tracking-[0.25em] text-black/40 animate-fade-in delay-700 md:left-8"
      >
        Bonjour, je suis Jean Hanniel, créatif indépendant.
      </p>

      {/* ── Red accent line (top) ── */}
      <span
        className="absolute top-0 left-0 z-20 h-[3px] w-24 bg-[var(--red)] animate-expand-width delay-200"
        aria-hidden
      />

      {/* ── Main layout ── */}
      <div className="relative flex min-h-screen flex-col md:flex-row mb-[100px]">

        {/* LEFT: giant typographic block */}
        <div className="relative z-10 flex flex-col justify-center pt-28 pb-10 pl-6 md:w-[64%] md:pl-8 md:pt-32 md:pb-16">

          <div className="select-none leading-[0.9]">

            {/* GRAPHIC — bold solid */}
            <div
              className="animate-fade-up delay-100"
              style={{ animationFillMode: 'both' }}
            >
              <span
                className="block font-bold uppercase tracking-tight text-black"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(3rem,10vw,8.5rem)',
                  lineHeight: 0.92,
                }}
              >
                DESIGNER
              </span>
            </div>

            {/* DESIGNER — outlined */}
            <div
              className="animate-fade-up delay-200"
              style={{ animationFillMode: 'both' }}
            >
              <span
                className="block font-bold uppercase tracking-tight"
                style={graphiqueStyle}
              >
                GRAPHIQUE
              </span>
            </div>

            {/* & PHOTOGRAPHER */}
            <div
              className="animate-fade-up delay-300"
              style={{ animationFillMode: 'both' }}
            >
              <span
                className="block font-bold uppercase tracking-tight text-black"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.8rem,6vw,5.5rem)',
                  lineHeight: 1,
                }}
              >
                {/* Red "&" */}
                <span style={{ color: 'var(--red)' }}>&amp;</span>{' '}PHOTOGRAPHE
              </span>
            </div>
          </div>

          {/* Separator + CTA — centered on GRAPHIQUE width */}
          <div
            className="mt-8 w-fit animate-fade-up delay-500"
            style={{ animationFillMode: 'both' }}
          >
            <div className="h-0 w-fit overflow-hidden opacity-0" aria-hidden>
              <span
                className="block font-bold uppercase tracking-tight"
                style={graphiqueStyle}
              >
                GRAPHIQUE
              </span>
            </div>
            <div className="relative left-1/2 flex w-max -translate-x-1/2 flex-col items-center gap-8">
              <div
                className="h-px w-16 animate-expand-width delay-500"
                style={{ background: 'var(--red)', animationFillMode: 'both' }}
                aria-hidden
              />
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="#portfolio"
                  className="group relative inline-flex w-fit items-center gap-2 overflow-hidden rounded-full bg-black px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-all duration-300"
                >
                  <span className="relative z-10">Un designer</span>
                  <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">→</span>
                  <span className="absolute inset-0 -translate-x-full bg-[var(--red)] transition-transform duration-300 group-hover:translate-x-0" />
                </a>
                <a
                  href="#portfolio"
                  className="group inline-flex w-fit items-center gap-2 rounded-full border border-black px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-black transition-all duration-300 hover:border-[var(--red)] hover:text-[var(--red)]"
                >
                  Un photographe
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: B&W portrait */}
        <div
          className="relative mt-12 px-6 animate-slide-right delay-200 md:absolute md:right-10 md:top-1/2 md:mt-0 md:w-[32%] md:-translate-y-1/2 md:px-0"
          style={{ animationFillMode: 'both' }}
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] border border-black/5">
            <Image
              src="/images/portrait.png"
              alt="Portrait de Jean Hanniel — photographe et designer graphique"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 32vw"
              className="object-cover object-top grayscale transition-all duration-700 hover:scale-105"
            />
            {/* Soft gradient overlay to reduce rawness */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-transparent mix-blend-multiply" />
            

          </div>
        </div>
      </div>

      {/* ── Scrolling ticker ── */}
      <div className="overflow-hidden border-y border-black/8 bg-white py-3">
        <div className="animate-ticker whitespace-nowrap text-[0.65rem] uppercase tracking-[0.3em] text-black/30" style={{ display: 'inline-block', width: 'max-content' }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="mx-10">
              Photographie &nbsp;✦&nbsp; Design Graphique &nbsp;✦&nbsp; Direction Artistique &nbsp;✦&nbsp; Identité Visuelle &nbsp;✦&nbsp; Photographie de Mariage
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
