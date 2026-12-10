import { useEffect, useRef, useState } from 'react'
import { PROCESS } from '../../constants/data'
import SectionHeading from '../ui/SectionHeading'
import Dot from '../ui/Dot'
import { cn } from '../../lib/cn'

/** Separación entre capas en la axonometría (unidades del SVG): compactas al inicio, abiertas al final. */
const GAP_MIN = 84
const GAP_MAX = 110
/** Escritorio: la lista y el diagrama quedan fijos a esta altura (top-28 = 112 px) mientras se recorren los pasos. */
const PIN_TOP = 112
/** Parte de la pantalla que ocupa lo fijo; el resto del alto de la sección es el recorrido del scroll. */
const PIN_SPAN = 0.8
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

/**
 * Proceso en 4 pasos = 4 capas de una axonometría explotada (docs/estructura-visual.md §5 S3).
 * - Escritorio: al bajar con el scroll, el paso activo sube de la capa 01 a la 04 y las capas se separan.
 *   Clic en un paso lleva el scroll hasta su tramo.
 * - Celular: acordeón, un paso abierto a la vez; sin scroll fijo.
 * - `prefers-reduced-motion`: las capas aparecen ya separadas y sólo cambia el resaltado.
 */
export default function Process() {
  const steps = PROCESS.steps
  const n = steps.length
  const gridRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [progress, setProgress] = useState(0)
  const [desktop, setDesktop] = useState(false)
  const [reduced, setReduced] = useState(false)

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
    let frame = 0
    const update = () => {
      frame = 0
      const el = gridRef.current
      if (!el) return
      // p = 0 cuando la sección se fija arriba; p = 1 al terminar su recorrido.
      const top = el.getBoundingClientRect().top
      const travel = el.offsetHeight - window.innerHeight * PIN_SPAN
      const p = clamp((PIN_TOP - top) / travel, 0, 1)
      setProgress(p)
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

  return (
    <section id="proceso" className="section bg-paper-2">
      <div className="section-container">
        <SectionHeading strong={PROCESS.title} />

        {/* En escritorio la grilla es alta (recorrido del scroll) y sus dos columnas quedan fijas. */}
        <div ref={gridRef} className="mt-12 grid gap-12 lg:min-h-[260vh] lg:grid-cols-2 lg:items-start">
          <ol className="border-t border-ink/15 lg:sticky lg:top-28">
            {steps.map((step, i) => {
              const open = i === active
              return (
                <li key={step.number} className="border-b border-ink/15">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`paso-${step.number}`}
                      onClick={() => goToStep(i)}
                      className="flex w-full items-center gap-4 py-5 text-left"
                    >
                      <span
                        className={cn(
                          'font-display text-4xl font-extrabold',
                          open ? 'text-ink' : 'text-ink/30'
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
                          'transition-opacity duration-base',
                          open ? 'opacity-100' : 'opacity-0'
                        )}
                      />
                    </button>
                  </h3>
                  <div id={`paso-${step.number}`} hidden={!open} className="pb-6 pl-[4.5rem]">
                    <ul className="space-y-1 font-display text-2xl uppercase">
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
                      <div key={stage.title} className="chamfer mt-5 bg-paper p-4">
                        <p className="meta">{stage.title}</p>
                        <p className="mt-1 text-sm">{stage.items.join(' · ')}</p>
                      </div>
                    ))}
                  </div>
                </li>
              )
            })}
          </ol>

          <LayerDiagram
            labels={steps.map((s) => s.layer)}
            active={active}
            gap={reduced ? GAP_MAX : GAP_MIN + (GAP_MAX - GAP_MIN) * progress}
          />
        </div>
      </div>
    </section>
  )
}

/**
 * Diagrama provisorio de capas apiladas; se reemplaza por los SVG de la axonometría real.
 * La capa 04 queda arriba, alineada con el inicio de la lista; las demás bajan separándose según `gap`.
 * Las capas hasta la activa se encienden (opacidad plena); la activa lleva el punto naranja.
 */
function LayerDiagram({ labels, active, gap }: { labels: string[]; active: number; gap: number }) {
  const count = labels.length
  const connectorMin = 84 + 4 // por debajo de esto, las capas se tocan y no hay línea punteada
  // Alto justo para las capas abiertas: arriba 20, abajo el rombo (60) y un margen.
  const viewHeight = 20 + (count - 1) * GAP_MAX + 64

  return (
    <div className="hidden lg:sticky lg:top-28 lg:block">
      <svg
        viewBox={`0 0 400 ${viewHeight}`}
        // Cabe entero en la pantalla: así se ven las 4 capas y la 01 (abajo) desde el inicio.
        className="mx-auto block max-h-[calc(100vh-9rem)] w-full max-w-md"
        role="img"
        aria-label="Capas del proceso"
      >
        {labels.map((label, k) => {
          // k = 0 es la capa 01 (abajo); la capa 04 queda arriba y el resto baja `gap` por nivel.
          const y = 20 + (count - 1 - k) * gap
          const on = k === active
          const revealed = k <= active
          const connectorTop = y - gap + 60
          return (
            <g key={label} className="transition-opacity duration-slow" opacity={revealed ? 1 : 0.3}>
              {k < count - 1 && gap > connectorMin && (
                <line
                  x1="150"
                  y1={connectorTop}
                  x2="150"
                  y2={y - 20}
                  className="stroke-ink"
                  strokeDasharray="4 4"
                />
              )}
              <polygon
                points={`150,${y - 20} 270,${y + 20} 150,${y + 60} 30,${y + 20}`}
                className={cn('fill-paper stroke-ink', on ? 'stroke-[1.5]' : 'stroke-1')}
              />
              {on && <circle cx="230" cy={y + 20} r="6" className="fill-dot" />}
              <text x="290" y={y + 24} className="fill-ink font-mono text-[11px] uppercase">
                {String(k + 1).padStart(2, '0')} {label}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
