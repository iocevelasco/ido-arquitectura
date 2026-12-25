import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { LARGE_SCALE } from '../../constants/data'
import { asset } from '../../constants/base'
import Dot from '../ui/Dot'
import SectionHeading from '../ui/SectionHeading'

/**
 * Obras a gran escala: video de 20 s hecho con fotos reales de la obra (docs/guion-video-obra-real.md).
 * - 16:9 en escritorio y 4:5 en celular: el archivo se elige después de montar (el prerender sale con el de escritorio).
 * - No se descarga hasta acercarse a la pantalla (`preload="none"` + IntersectionObserver).
 * - Se reproduce sólo mientras se ve; con `prefers-reduced-motion` queda en pausa con el poster.
 * - Botón de pausa (WCAG 2.2.2: animación de más de 5 s).
 */
export default function LargeScale() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [visible, setVisible] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [mobile, setMobile] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(query.matches)
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const query = window.matchMedia('(max-width: 767px)')
    setMobile(query.matches)
    const onChange = (e: MediaQueryListEvent) => setMobile(e.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.3,
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const { video } = LARGE_SCALE
  const file = mobile ? video.mobile : video

  // Con movimiento reducido no arranca solo, pero el botón permite verlo.
  const paused = reducedMotion ? !userPaused : userPaused
  const playing = visible && !paused

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    if (playing) el.play().catch(() => {})
    else el.pause()
    // Al cambiar de archivo (escritorio ↔ celular) el video se recarga: hay que volver a darle play.
  }, [playing, file.src])


  return (
    <section id="gran-escala" aria-label={LARGE_SCALE.label} className="section bg-paper-2">
      <div className="section-container">
        <SectionHeading strong={LARGE_SCALE.titleStrong} light={LARGE_SCALE.titleLight} />
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-2xl text-lg text-ink/80">{LARGE_SCALE.intro}</p>
          <ul className="meta flex flex-wrap gap-x-6 gap-y-3">
            {LARGE_SCALE.highlights.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <Dot />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mt-12">
          <video
            ref={videoRef}
            src={asset(file.src)}
            poster={asset(file.poster)}
            width={mobile ? 720 : 1280}
            height={mobile ? 900 : 720}
            muted
            loop
            playsInline
            preload="none"
            aria-label={video.label}
            className="chamfer aspect-[4/5] w-full bg-paper-2 object-cover md:aspect-video"
          />
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={paused ? 'Reproducir el video' : 'Pausar el video'}
              className="flex h-11 w-11 items-center justify-center bg-ink text-paper transition-colors duration-fast hover:bg-ink/80"
            >
              {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
