import { Compass } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'

const photoFiles = import.meta.glob('../../assets/travel/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}', {
  eager: true,
  import: 'default',
  query: '?url',
})

const [coverPhoto, ...galleryPhotos] = Object.entries(photoFiles)
  .sort(([firstPath], [secondPath]) => firstPath.localeCompare(secondPath, 'en', { numeric: true }))
  .map(([path, url], index) => {
    const name = path.split('/').pop().replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim()
    return { path, url, alt: name || `Travel photo ${index + 1}` }
  })

export default function Travel() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="travel" className="travel-section" aria-labelledby="travel-title">
      <div className="portfolio-container">
        <motion.div
          className="travel-journal"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="travel-journal-copy">
            <Compass size={31} strokeWidth={1.45} aria-hidden="true" />
            <h2 id="travel-title" className="section-title">Behind the Travel</h2>
            <p>When I step away from coding, I like to get out, explore somewhere new, and see where the road leads.</p>
          </div>
          {coverPhoto ? (
            <a className="travel-journal-cover" href={coverPhoto.url} target="_blank" rel="noreferrer">
              <img src={coverPhoto.url} alt={coverPhoto.alt} loading="lazy" decoding="async" />
            </a>
          ) : (
            <figure className="travel-journal-cover">
              <img
                src="/travel-journal-cover.webp"
                alt="An illustrated road winds between layers of green mountain ridges."
                loading="lazy"
                decoding="async"
              />
              <figcaption>Illustrated journal cover</figcaption>
            </figure>
          )}
        </motion.div>
        {galleryPhotos.length > 0 && (
          <ul className="travel-gallery" aria-label="Travel photos">
            {galleryPhotos.map(({ path, url, alt }) => (
              <li key={path}>
                <a href={url} target="_blank" rel="noreferrer">
                  <img src={url} alt={alt} loading="lazy" decoding="async" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
