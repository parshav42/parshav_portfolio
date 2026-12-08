import { ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import chandoliCollagePreview from '../../assets/chandoli-collage-preview.webp'
import flagPhotoPreview from '../../assets/flag-photo-preview.webp'

const photoFiles = import.meta.glob([
  '../../../traval_photo/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  '../../assets/travel/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
], {
  eager: true,
  import: 'default',
  query: '?url',
})

const featuredPhotos = {
  'ae01c6c3-ded2-4b49-83cc-595a00148245.jpeg': {
    order: 0,
    caption: 'The best part was who came along.',
    alt: 'Friends take a group selfie in a green field beside an orange flag.',
  },
  '7dfd9795-fa0d-48f9-bfe6-bf1f2d753a94.jpeg': {
    order: 2,
    caption: 'The falls did all the talking.',
    alt: 'A traveler stands beside rushing water below a waterfall on a wooded cliff.',
  },
  'chandoli.jpeg': {
    order: 1,
    caption: 'The hills slipped into the clouds.',
    alt: 'A traveler looks across a green valley toward cloud-covered hills.',
  },
  'd5bfcadf-7bdf-4a8b-9c88-4111fa26b7f3.jpeg': {
    order: 3,
    caption: 'You had to look up.',
    alt: 'Friends pose below the circular opening of an ornately carved stone dome.',
  },
  'chandoli 2.png': {
    order: 4,
    caption: 'Some memories come back in pieces.',
    alt: 'A collage places miniature portraits around a traveler at an overlook.',
    preview: chandoliCollagePreview,
  },
  'flag.png': {
    order: 5,
    caption: 'The wind had its own plans.',
    alt: 'An annotated group photo features friends beside a tall orange flag.',
    position: 'center 10%',
    preview: flagPhotoPreview,
  },
}

const travelPhotos = Object.entries(photoFiles)
  .map(([path, url], index) => {
    const filename = path.split('/').pop()
    const name = filename.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim()
    const details = featuredPhotos[filename]
    return { path, url, order: Number.MAX_SAFE_INTEGER, alt: name || `Travel photo ${index + 1}`, ...details }
  })
  .sort((first, second) => first.order - second.order || first.path.localeCompare(second.path, 'en', { numeric: true }))

export default function Travel() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="travel" className="travel-section" aria-labelledby="travel-title">
      <div className="portfolio-container">
        <div className="travel-heading">
          <h2 id="travel-title" className="section-title">Behind the Code</h2>
          <p>Some stories are better told in pictures.</p>
        </div>
        {travelPhotos.length > 0 ? (
          <motion.ul
            className="travel-gallery"
            aria-label="Travel photos"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            {travelPhotos.map(({ path, url, alt, caption, position, preview }) => (
              <li key={path}>
                <figure className="travel-photo">
                  <a href={url} target="_blank" rel="noreferrer">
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
