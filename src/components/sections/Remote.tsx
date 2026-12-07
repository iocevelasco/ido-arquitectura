import { REMOTE } from '../../constants/data'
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

        <div className="mt-16">
          <h3 className="font-display text-2xl font-bold text-ink">{REMOTE.plans.document.title}</h3>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2">
            {Array.from({ length: REMOTE.plans.document.count }, (_, i) => {
              const n = String(i + 1).padStart(2, '0')
              return (
                <li key={n}>
                  <ResponsiveImage
                    base={`${REMOTE.plans.document.base}-${n}`}
                    alt={`Página ${i + 1} del documento del proyecto Sky Panamá`}
                    width={1600}
                    height={900}
                    responsive
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="chamfer bg-paper"
                    imgClassName="object-contain"
                  />
                </li>
              )
            })}
          </ol>
        </div>

        <p className="mt-12 text-lg font-bold text-ink">{REMOTE.closing}</p>
      </div>
    </section>
  )
}
