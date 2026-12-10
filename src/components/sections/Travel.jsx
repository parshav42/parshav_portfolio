import { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { travelGalleryPath, travelPhotos } from '../../data/travelMedia'

export default function Travel() {
  const sectionRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (window.location.hash === '#travel') sectionRef.current.scrollIntoView()
  }, [])

  return (
    <section ref={sectionRef} id="travel" className="travel-section" aria-labelledby="travel-title">
      <div className="portfolio-container">
        <div className="travel-heading">
          <h2 id="travel-title" className="section-title">Behind the Code</h2>
          <a className="travel-gallery-link" href={travelGalleryPath}>
            View all photos and videos <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        {travelPhotos.length > 0 ? (
          <motion.ul
            className="travel-preview-grid"
            aria-label="Travel photo previews"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            {travelPhotos.slice(0, 4).map(({ path, url, alt, caption, position, preview }) => (
              <li key={path}>
                <figure className="travel-photo">
                  <a href={travelGalleryPath} aria-label={`Open the travel gallery. ${alt}`}>
                    <img src={preview ?? url} alt={alt} loading="lazy" decoding="async" style={{ objectPosition: position }} />
                    <span className="travel-photo-open" aria-hidden="true"><ArrowUpRight size={16} /></span>
                  </a>
                  {caption && <figcaption>{caption}</figcaption>}
                </figure>
              </li>
            ))}
          </motion.ul>
        ) : (
          <figure className="travel-photo travel-photo-cover">
            <img
              src="/travel-journal-cover.webp"
              alt="An illustrated road winds through green mountain ridges."
              loading="lazy"
              decoding="async"
            />
          </figure>
        )}
      </div>
    </section>
  )
}
