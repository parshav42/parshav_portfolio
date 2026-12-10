import chandoliCollagePreview from '../assets/chandoli-collage-preview.webp'
import flagPhotoPreview from '../assets/flag-photo-preview.webp'
import waterfallVideoPoster from '../assets/waterfall-video-poster.webp'

const photoFiles = import.meta.glob([
  '../../traval_photo/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  '../assets/travel/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
], { eager: true, import: 'default', query: '?url' })

const videoFiles = import.meta.glob([
  '../../traval_photo/**/*.{mp4,webm,MP4,WEBM}',
  '../assets/travel/**/*.{mp4,webm,MP4,WEBM}',
  // The gallery serves the audio-free export of this clip.
  '!../../traval_photo/WhatsApp Video 2026-12-10 at 6.43.10 PM.mp4',
], { eager: true, import: 'default', query: '?url&no-inline' })

const mediaDetails = {
  'ae01c6c3-ded2-4b49-83cc-595a00148245.jpeg': {
    order: 0,
    caption: 'The best part was who came along.',
    alt: 'Friends take a group selfie in a green field beside an orange flag.',
  },
  'chandoli.jpeg': {
    order: 1,
    caption: 'The hills slipped into the clouds.',
    alt: 'A traveler looks across a green valley toward cloud-covered hills.',
  },
  '7dfd9795-fa0d-48f9-bfe6-bf1f2d753a94.jpeg': {
    order: 2,
    caption: 'The falls did all the talking.',
    alt: 'A traveler stands beside rushing water below a waterfall on a wooded cliff.',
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
  'WhatsApp Image 2026-12-10 at 6.42.32 PM (1).jpeg': {
    alt: 'Friends sit around a restaurant table with plates and bowls.',
  },
  'WhatsApp Image 2026-12-10 at 6.42.32 PM.jpeg': {
    alt: 'Friends in rain jackets pose for a selfie on a path.',
  },
  'WhatsApp Image 2026-12-10 at 6.42.33 PM.jpeg': {
    alt: 'A group of friends stands in front of a waterfall and a wooded cliff.',
  },
  'waterfall-silent.mp4': {
    caption: 'On the rocks by the waterfall',
    alt: 'Travelers climb wet rocks beside a rushing waterfall.',
    preview: waterfallVideoPoster,
  },
}

function getTravelMedia(files, kind) {
  return Object.entries(files)
    .map(([path, url], index) => ({
      path,
      url,
      kind,
      alt: `Travel ${kind} ${index + 1}`,
      order: Number.MAX_SAFE_INTEGER,
      ...mediaDetails[path.split('/').pop()],
    }))
    .sort((first, second) => first.order - second.order || first.path.localeCompare(second.path, 'en', { numeric: true }))
}

export const travelGalleryPath = '/travel/'
export const travelPhotos = getTravelMedia(photoFiles, 'photo')
export const travelVideos = getTravelMedia(videoFiles, 'video')
