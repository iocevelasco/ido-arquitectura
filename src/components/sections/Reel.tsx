import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, FileText, Pause, Play } from 'lucide-react'
import { REEL } from '../../constants/data'
import { asset } from '../../constants/base'
import { LinkButton } from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'
import Dot from '../ui/Dot'
import { cn } from '../../lib/cn'

/**
 * Reel "del plano a la obra". Celular: texto arriba y el reel vertical completo abajo.
 * Escritorio: texto a la izquierda, video a la derecha.
 * - Luma: debajo de las etapas, tres beneficios para el cliente; sobre el video flota una maqueta del panel
 *   del cliente (ejemplo ilustrativo) que entra con fade y llena su barra de avance al aparecer.
 * - El video no se descarga hasta acercarse a la pantalla (`preload="none"` + IntersectionObserver).
 * - Se reproduce sólo mientras se ve; con `prefers-reduced-motion` queda en pausa con el póster.
 * - Botón de pausa (WCAG 2.2.2: animación de más de 5 s).
 */
export default function Reel() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [visible, setVisible] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(query.matches)
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.25,
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Con movimiento reducido no arranca solo, pero el botón permite verlo.
  const paused = reducedMotion ? !userPaused : userPaused
  const playing = visible && !paused

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    if (playing) el.play().catch(() => {})
    else el.pause()
  }, [playing])

  const { video, luma } = REEL

  return (
    <section
      aria-label={`${REEL.titleStrong} ${REEL.titleLight}`}
      className="section bg-ink text-paper"
    >
      <div className="section-container grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <SectionHeading strong={REEL.titleStrong} light={REEL.titleLight} tone="paper" />
          <p className="mt-6 max-w-md pl-5 text-lg text-paper/80">{REEL.intro}</p>
          <ol className="meta mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 pl-5 text-paper/70">
            {REEL.stages.map((stage, i) => (
              <li key={stage} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden="true" className="h-px w-6 bg-paper/30" />}
                <Dot />
                {stage}
              </li>
            ))}
          </ol>

          <div className="mt-10 border-t border-paper/15 pt-8">
            <SectionHeading
              as="h3"
              strong={luma.titleStrong}
              light={luma.titleLight}
              tone="paper"
            />
            <div className="pl-5">
              <p className="mt-5 max-w-md text-paper/80">
                {luma.lead} <strong className="font-bold text-paper">{luma.name}</strong>
                {luma.leadEnd}
              </p>
              <ul className="mt-5 space-y-2">
                {luma.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-center gap-3 font-display text-lg font-bold"
                  >
                    <Dot />
                    {benefit}
                  </li>
                ))}
              </ul>
              <a
                href={luma.link.href}
                target="_blank"
                rel="noopener"
                className="meta mt-5 inline-flex items-center gap-1 text-paper/70 underline-offset-4 transition-colors duration-fast hover:text-paper hover:underline"
              >
                {luma.link.label}
                <ArrowUpRight size={14} aria-hidden="true" />
                <span className="sr-only">(se abre en otra pestaña)</span>
              </a>
            </div>
          </div>

          <LinkButton href="#contacto" variant="accent" className="ml-5 mt-10">
            {REEL.cta}
          </LinkButton>
        </div>

        <div className="relative mx-auto w-full max-w-sm md:max-w-[min(24rem,calc(75svh*0.5625))]">
          <video
            ref={videoRef}
            src={asset(video.src)}
            poster={asset(video.poster)}
            width={video.width}
            height={video.height}
            muted
            loop
            playsInline
            preload="none"
            aria-label={video.label}
            className="chamfer block aspect-[9/16] h-auto w-full bg-ink object-cover"
          />
          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            aria-label={playing ? 'Pausar el video' : 'Reproducir el video'}
            // Arriba: abajo a la izquierda flota la maqueta de Luma.
            className="absolute left-3 top-3 flex h-11 w-11 items-center justify-center bg-paper text-ink transition-colors duration-fast hover:bg-paper/85"
          >
            {playing ? (
              <Pause size={16} aria-hidden="true" />
            ) : (
              <Play size={16} aria-hidden="true" />
            )}
          </button>
          <LumaMockup />
        </div>
      </div>
    </section>
  )
}

/**
 * Panel del cliente en Luma, dibujado con los colores de IDO (no es una captura de la app).
 * Escritorio: flota sobre la esquina inferior izquierda del video. Celular: se monta sobre su borde inferior.
 * Al entrar en pantalla aparece con fade-up y la barra se llena hasta el avance del ejemplo.
 */
function LumaMockup() {
  const m = REEL.luma.mockup
  const ref = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <figure
      ref={ref}
      aria-label={m.label}
      className={cn(
        'chamfer relative z-10 mx-auto -mt-20 w-[85%] bg-paper p-5 text-ink shadow-2xl transition-[opacity,transform] duration-scene ease-out',
        'md:absolute md:-left-12 md:bottom-10 lg:-left-20 md:mt-0 md:w-64',
        shown ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      )}
    >
      <p className="font-display text-lg font-extrabold uppercase leading-tight">
        {m.project}
      </p>

      <div className="mt-4">
        <div className="flex items-baseline justify-between">
          <span className="meta">{m.progressLabel}</span>
          <span className="font-display text-2xl font-extrabold">{m.progress} %</span>
        </div>
        <div
          role="progressbar"
          aria-label={m.progressLabel}
          aria-valuenow={m.progress}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-1 h-2 bg-ink/10"
        >
          <div
            className="h-full bg-dot transition-[width] delay-300 duration-scene ease-out"
            style={{ width: shown ? `${m.progress}%` : '0%' }}
          />
        </div>
      </div>

      <div className="mt-4 border-t border-ink/10 pt-3">
        <p className="meta">{m.milestoneLabel}</p>
        <p className="mt-1 flex items-start gap-2 text-sm font-medium">
          <Dot className="mt-1.5 shrink-0" />
          <span>
            {m.milestone}
            <span className="block text-xs text-ink/60">{m.milestoneWhen}</span>
          </span>
        </p>
      </div>

      <div className="mt-3 border-t border-ink/10 pt-3">
        <div className="flex items-center justify-between">
          <span className="meta">{m.paymentsLabel}</span>
          <span className="text-sm font-bold">
            {m.paymentsPaid} / {m.paymentsTotal}
          </span>
        </div>
        <ol aria-hidden="true" className="mt-2 flex gap-1">
          {Array.from({ length: m.paymentsTotal }, (_, i) => (
            <li
              key={i}
              className={cn('h-1.5 flex-1', i < m.paymentsPaid ? 'bg-ink' : 'bg-ink/15')}
            />
          ))}
        </ol>
      </div>

      <p className="mt-4 flex items-center gap-2 bg-ink px-3 py-2 text-xs font-medium uppercase tracking-wide text-paper">
        <FileText size={14} aria-hidden="true" />
        <span className="flex-1">{m.docs}</span>
        <ArrowRight size={14} aria-hidden="true" />
      </p>
    </figure>
  )
}
