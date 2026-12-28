import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ChevronRight, X } from 'lucide-react'
import { PROCESS, type ProcessStep } from '../../constants/data'
import { asset } from '../../constants/base'
import SectionHeading from '../ui/SectionHeading'
import Dot from '../ui/Dot'
import { cn } from '../../lib/cn'

/** Escritorio: la lista y la imagen quedan fijas a esta altura (top-28 = 112 px) mientras se recorren los pasos. */
const PIN_TOP = 112
/** Parte de la pantalla que ocupa lo fijo; el resto del alto de la sección es el recorrido del scroll. */
const PIN_SPAN = 0.8
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

/**
 * Proceso en 4 pasos = 4 capas de la obra (docs/estructura-visual.md §5 S3), cada una con su ilustración.
 * Las imágenes tienen el fondo exacto de la sección (`paper-2`): la casa se ve flotando, sin cuadro.
 * - Escritorio: scroll fijo. Al bajar, el paso activo avanza de 01 a 04 y la imagen de la derecha cambia
 *   con un fundido cruzado. Clic en un paso lleva el scroll hasta su tramo.
 * - Celular: lista compacta. Al tocar un paso se abre a pantalla completa, dividida 50/50: arriba el texto,
 *   abajo la imagen y el botón «Siguiente paso». Entre pasos, texto e imagen hacen fundido.
 * - `prefers-reduced-motion`: el reset global de index.css deja los cambios instantáneos y sin vaivén.
 */
export default function Process() {
  const steps = PROCESS.steps
  const n = steps.length
  const gridRef = useRef<HTMLDivElement>(null)
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [active, setActive] = useState(0)
  const [desktop, setDesktop] = useState(false)
  const [reduced, setReduced] = useState(false)
  // Celular: vista del paso a pantalla dividida.
  const [viewerOpen, setViewerOpen] = useState(false)

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 1024px)')
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      setDesktop(mqDesktop.matches)
      setReduced(mqReduced.matches)
    }
    sync()
    mqDesktop.addEventListener('change', sync)
    mqReduced.addEventListener('change', sync)
    return () => {
      mqDesktop.removeEventListener('change', sync)
      mqReduced.removeEventListener('change', sync)
    }
  }, [])

  // Escritorio: el avance de la sección dentro de la pantalla decide el paso activo.
  useEffect(() => {
    if (!desktop) return
    setViewerOpen(false)
    let frame = 0
    const update = () => {
      frame = 0
      const el = gridRef.current
      if (!el) return
      // p = 0 cuando la sección se fija arriba; p = 1 al terminar su recorrido.
      const top = el.getBoundingClientRect().top
      const travel = el.offsetHeight - window.innerHeight * PIN_SPAN
      const p = clamp((PIN_TOP - top) / travel, 0, 1)
      setActive(Math.min(n - 1, Math.floor(p * n)))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [desktop, n])

  const goToStep = (i: number) => {
    if (!desktop) {
      setActive(i)
      setViewerOpen(true)
      return
    }
    const el = gridRef.current
    if (!el) return
    // Centro del tramo del paso i, en el mismo marco que usa el scroll.
    const travel = el.offsetHeight - window.innerHeight * PIN_SPAN
    const wantedTop = PIN_TOP - ((i + 0.5) / n) * travel
    const currentTop = el.getBoundingClientRect().top
    window.scrollBy({ top: currentTop - wantedTop, behavior: reduced ? 'auto' : 'smooth' })
  }

  const closeViewer = () => {
    setViewerOpen(false)
    // El foco vuelve al paso que se estaba viendo.
    triggerRefs.current[active]?.focus()
  }

  return (
    <section id="proceso" className="section bg-paper-2">
      <div className="section-container">
        <SectionHeading strong={PROCESS.title} />

        {/* En escritorio la grilla es alta (recorrido del scroll) y sus dos columnas quedan fijas. */}
        <div ref={gridRef} className="mt-12 grid gap-12 lg:min-h-[260vh] lg:grid-cols-2 lg:items-start">
          <ol className="border-t border-ink/15 lg:sticky lg:top-28">
            {steps.map((step, i) => {
              const on = i === active
              const open = desktop && on
              return (
                <li key={step.number} className="border-b border-ink/15">
                  <h3>
                    <button
                      ref={(el) => {
                        triggerRefs.current[i] = el
                      }}
                      type="button"
                      // Escritorio: despliega el paso. Celular: abre la vista a pantalla dividida.
                      aria-expanded={desktop ? open : undefined}
                      aria-controls={desktop ? `paso-${step.number}` : 'proceso-visor'}
                      aria-haspopup={desktop ? undefined : 'dialog'}
                      onClick={() => goToStep(i)}
                      className="flex w-full items-center gap-4 py-5 text-left"
                    >
                      <span
                        className={cn(
                          'font-display text-4xl font-extrabold transition-colors duration-slow',
                          on && desktop ? 'text-ink' : 'text-ink/30'
                        )}
                      >
                        {step.number}
                      </span>
                      <span aria-hidden="true" className="h-px w-8 bg-ink/30" />
                      <span className="flex-1 font-display text-lg uppercase tracking-wide">
                        {step.title}
                      </span>
                      <Dot
                        className={cn(
                          'hidden transition-opacity duration-base lg:inline-block',
                          on ? 'opacity-100' : 'opacity-0'
                        )}
                      />
                      <ChevronRight aria-hidden="true" className="h-5 w-5 shrink-0 text-ink/60 lg:hidden" />
                      <span className="sr-only lg:hidden">{PROCESS.viewer.open}</span>
                    </button>
                  </h3>
                  {/* Al pasar de oculto a visible, la animación corre de nuevo: el paso entra con un fade in. */}
                  <div
                    id={`paso-${step.number}`}
                    hidden={!open}
                    className="pb-6 pl-[4.5rem] motion-safe:animate-fade-up"
                  >
                    <StepBody step={step} />
                  </div>
                </li>
              )
            })}
          </ol>

          {/* Escritorio: la imagen del paso activo, fija al lado de la lista. */}
          <figure className="hidden lg:sticky lg:top-28 lg:block">
            <div className="mx-auto w-full max-w-[min(32rem,calc(100vh-12rem))]">
              <StepImages active={active} />
              <figcaption className="mt-4 flex items-center gap-4">
                <Progress active={active} />
                <span key={active} className="meta flex items-center gap-2 motion-safe:animate-fade-up">
                  <Dot />
                  Capa {steps[active].number} · {steps[active].layer}
                </span>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>

      {!desktop && (
        <StepViewer
          open={viewerOpen}
          active={active}
          onNext={() => setActive((i) => Math.min(n - 1, i + 1))}
          onClose={closeViewer}
        />
      )}
    </section>
  )
}

/** Viñetas y bloques de un paso; los usan la lista de escritorio y la vista de celular. */
function StepBody({ step, compact = false }: { step: ProcessStep; compact?: boolean }) {
  return (
    <>
      <ul className={cn('font-display uppercase', compact ? 'space-y-0.5 text-xl' : 'space-y-1 text-2xl')}>
        {step.points.map((p) => (
          <li key={p.strong} className="flex items-center gap-3">
            <Dot />
            <span>
              <span className="font-extrabold">{p.strong}</span>
              {p.light && <span className="font-light text-ink/60"> {p.light}</span>}
            </span>
          </li>
        ))}
      </ul>
      {step.stages?.map((stage) => (
        <div key={stage.title} className={cn('chamfer bg-paper', compact ? 'mt-3 px-4 py-3' : 'mt-5 p-4')}>
          <p className="meta">{stage.title}</p>
          <p className="mt-1 text-sm">{stage.items.join(' · ')}</p>
        </div>
      ))}
    </>
  )
}

/** Barra de 4 tramos: se llenan hasta el paso activo. */
function Progress({ active }: { active: number }) {
  return (
    <ol aria-hidden="true" className="flex flex-1 gap-1">
      {PROCESS.steps.map((s, i) => (
        <li
          key={s.number}
          className={cn('h-0.5 flex-1 transition-colors duration-slow', i <= active ? 'bg-ink' : 'bg-ink/15')}
        />
      ))}
    </ol>
  )
}

/**
 * Celular: un paso a pantalla completa, dividida 50/50 (texto arriba, imagen abajo).
 * Entra y sale con fade; entre pasos, el texto entra con fade-up y la imagen con fundido cruzado.
 * Siempre montada (para poder animar la salida); cerrada queda `invisible` y fuera del árbol accesible.
 */
function StepViewer({
  open,
  active,
  onNext,
  onClose,
}: {
  open: boolean
  active: number
  onNext: () => void
  onClose: () => void
}) {
  const steps = PROCESS.steps
  const step = steps[active]
  const last = active === steps.length - 1
  const closeRef = useRef<HTMLButtonElement>(null)
  // En un ref: así el efecto corre sólo al abrir/cerrar y no le roba el foco a «Siguiente paso».
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  // Abierta: bloquea el scroll de la página, cierra con Escape y lleva el foco al botón de cerrar.
  useEffect(() => {
    if (!open) return
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    // Un cuadro después, con el diálogo ya pintado.
    const frame = requestAnimationFrame(() => closeRef.current?.focus())
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener('keydown', onKey)
      cancelAnimationFrame(frame)
    }
  }, [open])

  return (
    <div
      id="proceso-visor"
      role="dialog"
      aria-modal="true"
      aria-labelledby="proceso-visor-titulo"
      aria-hidden={!open}
      className={cn(
        'fixed inset-0 z-[60] grid h-[100dvh] grid-rows-2 bg-paper-2 duration-slow ease-out',
        // Al abrir, `visible` es inmediato (para poder enfocar); al cerrar espera a que termine el fade.
        open ? 'visible opacity-100 transition-opacity' : 'invisible opacity-0 transition-[opacity,visibility]'
      )}
    >
      {/* Mitad de arriba: el texto del paso */}
      <div className="flex min-h-0 flex-col border-b border-ink/15 px-4 pt-4">
        <div className="flex items-center gap-4">
          <p className="meta flex-1">
            {step.number} {PROCESS.viewer.of} {String(steps.length).padStart(2, '0')} · {step.layer}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={PROCESS.viewer.close}
            className="-mr-2 flex h-11 w-11 items-center justify-center text-ink"
          >
            <X aria-hidden="true" className="h-6 w-6" />
          </button>
        </div>
        <div className="mt-2">
          <Progress active={active} />
        </div>
        <div key={active} className="mt-4 min-h-0 flex-1 overflow-y-auto pb-4 motion-safe:animate-fade-up">
          <h3 id="proceso-visor-titulo" className="flex items-center gap-4">
            <span className="font-display text-4xl font-extrabold">{step.number}</span>
            <span aria-hidden="true" className="h-px w-8 bg-ink/30" />
            <span className="flex-1 font-display text-lg uppercase tracking-wide">{step.title}</span>
          </h3>
          <div className="mt-3">
            <StepBody step={step} compact />
          </div>
        </div>
      </div>

      {/* Mitad de abajo: la imagen flotando y el botón */}
      <div className="flex min-h-0 flex-col items-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2">
        <div className="flex min-h-0 w-full flex-1 items-center justify-center">
          <div className="aspect-square h-full max-h-full max-w-full">
            <StepImages active={active} />
          </div>
        </div>
        {last ? (
          <button
            type="button"
            onClick={onClose}
            className="flex h-12 w-full items-center justify-center gap-2 bg-dot font-display font-bold uppercase tracking-wide text-ink"
          >
            {PROCESS.viewer.finish}
            <ArrowDown aria-hidden="true" className="h-5 w-5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onNext}
            className="flex h-12 w-full items-center justify-center gap-2 bg-ink font-display font-bold uppercase tracking-wide text-paper"
          >
            {PROCESS.viewer.next}
            <ArrowRight aria-hidden="true" className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>
  )
}

/**
 * Las 4 ilustraciones apiladas; sólo la del paso activo es visible y flota con un vaivén suave.
 * Al cambiar de paso, la anterior se desvanece y la nueva entra con un leve zoom (fundido cruzado).
 */
function StepImages({ active }: { active: number }) {
  return (
    <div className="relative aspect-square motion-safe:animate-float">
      {PROCESS.steps.map((step, i) => {
        const on = i === active
        return (
          <img
            key={step.number}
            src={asset(step.image.src)}
            // Sólo la visible se anuncia; las ocultas son decorativas.
            alt={on ? step.image.alt : ''}
            aria-hidden={!on}
            width={800}
            height={800}
            loading="lazy"
            decoding="async"
            className={cn(
              'absolute inset-0 h-full w-full object-contain transition-[opacity,transform] duration-scene ease-out',
              on ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'
            )}
          />
        )
      })}
    </div>
  )
}
