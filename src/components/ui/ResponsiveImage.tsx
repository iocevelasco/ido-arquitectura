import { useEffect, useRef, useState } from 'react'
import { asset } from '../../constants/base'
import { cn } from '../../lib/cn'

interface ResponsiveImageProps {
  /** Ruta sin extensión ('images/proyectos/diasa/obra-01') o con .webp. */
  base: string
  alt: string
  /** Tamaño intrínseco: reserva el espacio antes de cargar (sin saltos de diseño). */
  width: number
  height: number
  /** Con `true` usa `${base}-800.webp` para pantallas chicas (generado por scripts/optimize-images.sh). */
  responsive?: boolean
  /** Ancho que ocupa la imagen en pantalla, para que el navegador elija la versión correcta. */
  sizes?: string
  /** Sólo para lo que se ve al abrir la página (hero): carga inmediata en vez de diferida. */
  priority?: boolean
  /** Ocupa el 100 % del contenedor padre en vez de fijar la proporción. */
  fill?: boolean
  /** Clases del contenedor (tamaño, forma, borde). */
  className?: string
  /** Clases de la imagen (object-fit, filtros, transiciones). */
  imgClassName?: string
}

/**
 * Imagen con esqueleto mientras se descarga y fundido al cargar.
 * - El texto de la página no espera: la imagen se pide en paralelo (lazy, salvo `priority`).
 * - La proporción viene de width/height, así el espacio está reservado desde el inicio.
 */
export default function ResponsiveImage({
  base,
  alt,
  width,
  height,
  responsive = false,
  sizes = '100vw',
  priority = false,
  fill = false,
  className,
  imgClassName,
}: ResponsiveImageProps) {
  const imgRef = useRef<HTMLImageElement>(null)
  const [loaded, setLoaded] = useState(false)

  // Si la imagen ya estaba en caché antes de montar, onLoad no se dispara: se revisa al montar.
  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete && img.naturalWidth > 0) setLoaded(true)
  }, [])

  const root = base.replace(/\.webp$/, '')
  const src = asset(`${root}.webp`)
  const srcSet = responsive ? `${asset(`${root}-800.webp`)} 800w, ${src} 1600w` : undefined

  return (
    <div
      className={cn('relative overflow-hidden', fill ? 'h-full w-full' : 'w-full', className)}
      style={fill ? undefined : { aspectRatio: `${width} / ${height}` }}
    >
      {!loaded && (
        <div aria-hidden="true" className="absolute inset-0 animate-pulse bg-ink/10" />
      )}
      <img
        ref={imgRef}
        src={src}
        srcSet={srcSet}
        sizes={responsive ? sizes : undefined}
        width={width}
        height={height}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={cn(
          'h-full w-full transition-opacity duration-slow ease-out',
          loaded ? 'opacity-100' : 'opacity-0',
          imgClassName
        )}
      />
    </div>
  )
}
