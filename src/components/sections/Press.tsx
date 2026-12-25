import { ArrowUpRight } from 'lucide-react'
import { PRESS } from '../../constants/data'
import { asset } from '../../constants/base'
import ResponsiveImage from '../ui/ResponsiveImage'
import SectionHeading from '../ui/SectionHeading'

/**
 * Prensa: la publicación en Entre Rayas 147 (docs/estructura-visual.md §5 S6).
 * Portada: foto real enderezada y con el balance corregido. Páginas: el archivo digital de la doble
 * página que mandó el estudio, separado en dos. No se generó ni se cambió nada de su contenido. La portada se endereza al pasar el mouse (de −3° a 0°, sube 4 px).
 */
export default function Press() {
  return (
    <section id="prensa" aria-labelledby="prensa-titulo" className="section bg-ink text-paper">
      <div className="section-container">
        <SectionHeading id="prensa-titulo" strong={PRESS.titleStrong} light={PRESS.titleLight} tone="paper" />
        <p className="mt-6 max-w-2xl text-lg text-paper/80">{PRESS.intro}</p>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
          <figure className="lg:col-span-4">
            <div className="relative mx-auto max-w-xs lg:max-w-none">
              <div className="-rotate-3 shadow-2xl transition-transform duration-base ease-out hover:-translate-y-1 hover:rotate-0">
                <ResponsiveImage
                  base={PRESS.cover.src}
                  alt={PRESS.cover.alt}
                  width={1200}
                  height={1576}
                  responsive
                  sizes="(min-width: 1024px) 30vw, 320px"
                  className="w-full"
                />
              </div>
              <span
                aria-hidden="true"
                className="absolute -right-4 -top-4 flex h-20 w-20 rotate-[-8deg] items-center justify-center rounded-full bg-sun font-display text-xs font-extrabold uppercase tracking-widest text-ink"
              >
                {PRESS.stamp}
              </span>
            </div>
            <figcaption className="mt-8 text-center lg:text-left">
              <span className="meta text-paper/60">{PRESS.label}</span>
              <span className="mt-2 block font-display text-2xl uppercase">
                <span className="font-extrabold">{PRESS.magazine}</span>{' '}
                <span className="font-light">{PRESS.issue}</span>
              </span>
            </figcaption>
          </figure>

          <ul className="grid gap-10 sm:grid-cols-2 lg:col-span-8">
            {PRESS.articles.map((article) => (
              <li key={article.id} className="flex flex-col">
                <a
                  href={asset(`${article.image.src}.webp`)}
                  target="_blank"
                  rel="noopener"
                  className="group block focus-visible:outline-offset-4"
                >
                  <ResponsiveImage
                    base={article.image.src}
                    alt={article.image.alt}
                    width={1260}
                    height={1512}
                    responsive
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="chamfer w-full"
                    imgClassName="transition-transform duration-slow group-hover:scale-[1.02]"
                  />
                  <span className="meta mt-4 flex items-center gap-2 text-paper/70 group-hover:text-paper">
                    {PRESS.open} · {article.page}
                    <ArrowUpRight size={14} aria-hidden="true" />
                    <span className="sr-only">(se abre en otra pestaña)</span>
                  </span>
                </a>
                <h3 className="mt-4 font-display text-2xl uppercase leading-tight">
                  <span className="font-extrabold">{article.titleStrong}</span>{' '}
                  <span className="font-light">{article.titleLight}</span>
                </h3>
                <p className="meta mt-2 text-sun">{article.client}</p>
                <p className="mt-3 text-paper/80">{article.summary}</p>
              </li>
            ))}
          </ul>
        </div>

        <p className="meta mt-12 text-paper/50">{PRESS.citation}</p>
      </div>
    </section>
  )
}
