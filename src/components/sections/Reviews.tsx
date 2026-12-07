import { Star } from 'lucide-react'
import { REVIEWS } from '../../constants/data'
import ResponsiveImage from '../ui/ResponsiveImage'
import SectionHeading from '../ui/SectionHeading'

/** Reseñas de Google con una foto del trabajo de cada cliente (docs/estructura-visual.md §5). */
export default function Reviews() {
  return (
    <section id="resenas" aria-labelledby="resenas-titulo" className="section">
      <div className="section-container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading strong={REVIEWS.titleStrong} light={REVIEWS.titleLight} />
          <div className="flex items-center gap-3">
            <div className="flex text-dot" aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} size={18} className="fill-current" />
              ))}
            </div>
            <p className="meta text-ink">
              {REVIEWS.rating} de 5 · {REVIEWS.ratingCount} opiniones en Google
            </p>
          </div>
        </div>

        <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {REVIEWS.items.map((review) => (
            <li key={review.id} className="flex flex-col">
              <ResponsiveImage
                base={review.photo.src}
                alt={review.photo.alt}
                width={750}
                height={1000}
                className="chamfer w-full"
                imgClassName="object-cover"
              />
              <blockquote className="mt-6 flex-1 text-ink/80">
                <p>“{review.text}”</p>
              </blockquote>
              <p className="meta mt-4 text-ink">
                <cite className="not-italic">{review.author}</cite> · {review.context}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
