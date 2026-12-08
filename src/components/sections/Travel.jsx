import { Compass } from 'lucide-react'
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
    caption: 'Out with friends',
    alt: 'Friends take a group selfie in a green field beside an orange flag.',
  },
  '7dfd9795-fa0d-48f9-bfe6-bf1f2d753a94.jpeg': {
    order: 1,
    caption: 'Waterfall stop',
    alt: 'A traveler stands beside rushing water below a waterfall on a wooded cliff.',
  },
  'chandoli.jpeg': {
    order: 2,
    caption: 'Chandoli overlook',
    alt: 'A traveler looks across Chandoli’s green valley toward cloud-covered hills.',
  },
  'd5bfcadf-7bdf-4a8b-9c88-4111fa26b7f3.jpeg': {
    order: 3,
    caption: 'Under the carved dome',
    alt: 'Friends pose below the circular opening of an ornately carved stone dome.',
  },
  'chandoli 2.png': {
    order: 4,
    caption: 'Chandoli, reimagined',
    alt: 'A collage places miniature portraits around a traveler at the Chandoli overlook.',
    preview: chandoliCollagePreview,
  },
  'flag.png': {
    order: 5,
    caption: 'The flag photo',
    alt: 'An annotated group photo features friends beside a tall orange flag.',
    position: 'center 10%',
    preview: flagPhotoPreview,
  },
}

const [coverPhoto, ...galleryPhotos] = Object.entries(photoFiles)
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
        <motion.div
          className="travel-journal"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="travel-journal-copy">
            <Compass size={31} strokeWidth={1.45} aria-hidden="true" />
            <h2 id="travel-title" className="section-title">Behind the Code</h2>
            <p>A few days away from the keyboard, from a misty overlook in Chandoli to a waterfall stop and time out with friends.</p>
          </div>
          {coverPhoto ? (
            <a className="travel-journal-cover" href={coverPhoto.url} target="_blank" rel="noreferrer">
              <figure>
                <img src={coverPhoto.url} alt={coverPhoto.alt} loading="lazy" decoding="async" />
                {coverPhoto.caption && <figcaption>{coverPhoto.caption}</figcaption>}
              </figure>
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
            {galleryPhotos.map(({ path, url, alt, caption, position, preview }) => (
              <li key={path}>
                <a href={url} target="_blank" rel="noreferrer">
                  <figure>
                    <img src={preview ?? url} alt={alt} loading="lazy" decoding="async" style={{ objectPosition: position }} />
                    {caption && <figcaption>{caption}</figcaption>}
                  </figure>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
