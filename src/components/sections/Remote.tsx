import { REMOTE } from '../../constants/data'
import Dot from '../ui/Dot'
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

        <p className="mt-12 text-lg font-bold text-ink">{REMOTE.closing}</p>
      </div>
    </section>
  )
}

