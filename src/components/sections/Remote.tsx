import { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { REMOTE } from '../../constants/data'
import { cn } from '../../lib/cn'
import Dot from '../ui/Dot'
import ResponsiveImage from '../ui/ResponsiveImage'
import SectionHeading from '../ui/SectionHeading'

/** Trabajo remoto e internacional: planos y asesoría a distancia (data en `REMOTE`). */
export default function Remote() {
  return (
    <section id="remoto" aria-label={REMOTE.label} className="section bg-paper-2">
      <div className="section-container">
        <SectionHeading strong={REMOTE.titleStrong} light={REMOTE.titleLight} />
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-2xl text-lg text-ink/80">{REMOTE.intro}</p>
          <ul className="meta flex flex-wrap gap-x-6 gap-y-3">
            {REMOTE.highlights.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <Dot />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REMOTE.services.map((service) => (
            <li key={service.title} className="chamfer flex flex-col gap-3 border border-ink/15 bg-paper p-6">
              <h3 className="font-display text-xl font-bold text-ink">{service.title}</h3>
              <p className="text-ink/80">{service.text}</p>
            </li>
          ))}
        </ul>

        <h3 className="mt-16 font-display text-2xl font-bold text-ink">{REMOTE.plans.document.title}</h3>
      </div>

      <DocumentMarquee />

      <div className="section-container">
        <p className="mt-12 text-lg font-bold text-ink">{REMOTE.closing}</p>
      </div>
    </section>
  )
}

/**
 * Páginas del documento de Sky Panamá en una cinta continua, de borde a borde de la pantalla.
 * - Avanza sola; se pausa con el cursor o el foco encima y con el botón (WCAG 2.2.2).
 * - La pista va duplicada para que el ciclo no tenga salto; la copia queda oculta a lectores de pantalla.
 * - `prefers-reduced-motion`: sin animación, la fila se recorre con scroll horizontal.
 */
function DocumentMarquee() {
  const { document: doc } = REMOTE.plans
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(query.matches)
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  const pages = doc.pages
  // La duración de `animate-marquee` está pensada para 24 páginas: se escala para mantener la velocidad.
  const duration = `${Math.round((280 * pages.length) / 24)}s`

  // Cada página: 52rem de ancho en escritorio (468 px de alto); en celular, como máximo el 90 % de la pantalla.
  const track = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} className="flex shrink-0 gap-4 pr-4">
      {pages.map(({ n, alt }) => (
        <li key={n} className="w-[min(36rem,90vw)] shrink-0 sm:w-[52rem]">
          <ResponsiveImage
            base={`${doc.base}-${n}`}
            alt={copy ? '' : alt}
            width={1600}
            height={900}
            responsive
            sizes="(min-width: 640px) 52rem, 90vw"
            className="chamfer bg-paper"
            imgClassName="object-contain"
          />
        </li>
      ))}
    </ul>
  )

  return (
    <div className="mt-8">
      <div
        role="region"
        aria-roledescription="carrusel"
        aria-label="Páginas del documento de Sky Panamá"
        className={cn('group', reduced ? 'overflow-x-auto' : 'overflow-hidden')}
      >
        <div
          className={cn(
            'flex w-max',
            !reduced &&
              'animate-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none'
          )}
          style={{ animationDuration: duration, ...(paused ? { animationPlayState: 'paused' } : {}) }}
        >
          {track(false)}
          {!reduced && track(true)}
        </div>
      </div>

      {!reduced && (
        <div className="section-container mt-3">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Reanudar el carrusel' : 'Pausar el carrusel'}
            className="flex h-11 w-11 items-center justify-center bg-ink text-paper transition-colors duration-fast hover:bg-ink/80"
          >
            {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
        </div>
      )}
    </div>
  )
}
