import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ChevronLeft, ChevronRight, Maximize2, Play, VolumeX, X } from 'lucide-react'
import { travelPhotos, travelVideos } from '../data/travelMedia'

const travelMedia = [...travelPhotos, ...travelVideos]
const mediaCount = [
  `${travelPhotos.length} ${travelPhotos.length === 1 ? 'photo' : 'photos'}`,
  `${travelVideos.length} ${travelVideos.length === 1 ? 'video' : 'videos'}`,
].join(' · ')

export default function TravelGallery() {
  const dialogRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(null)
  const activeMedia = activeIndex === null ? null : travelMedia[activeIndex]

  useEffect(() => {
    document.title = 'Travel gallery | Parshav Khoche'
  }, [])

  const openMedia = (index) => {
    setActiveIndex(index)
    dialogRef.current.showModal()
  }

  const stepMedia = (direction) => {
    setActiveIndex((index) => (index + direction + travelMedia.length) % travelMedia.length)
  }

  const handleViewerKeys = (event) => {
    if (event.target instanceof HTMLVideoElement) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      stepMedia(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }

  return (
    <main className="travel-section travel-page" aria-labelledby="travel-gallery-title">
      <div className="portfolio-container">
        <a className="travel-back-link" href="/#travel">
          <ArrowLeft size={17} aria-hidden="true" /> Back to portfolio
        </a>
        <header className="travel-heading">
          <h1 id="travel-gallery-title" className="section-title">Travel gallery</h1>
          <p>{mediaCount}</p>
        </header>

        <ul className="travel-media-grid" aria-label="Travel photos and videos">
          {travelMedia.map(({ path, url, kind, alt, caption, position, preview }, index) => {
            const isVideo = kind === 'video'
            const ThumbnailIcon = isVideo ? Play : Maximize2

            return (
              <li key={path}>
                <figure className="travel-photo">
                  <button type="button" aria-label={alt} aria-haspopup="dialog" onClick={() => openMedia(index)}>
                    {(!isVideo || preview) && (
                      <img src={preview ?? url} alt="" loading="lazy" decoding="async" style={{ objectPosition: position }} />
                    )}
                    <span className={isVideo ? 'travel-video-play' : 'travel-photo-open'} aria-hidden="true">
                      <ThumbnailIcon size={isVideo ? 23 : 16} />
                    </span>
                    {isVideo && <span className="travel-video-label"><VolumeX size={14} aria-hidden="true" /> Muted video</span>}
                  </button>
                  {(caption || isVideo) && <figcaption>{caption ?? alt}</figcaption>}
                </figure>
              </li>
            )
          })}
        </ul>
        {travelMedia.length === 0 && <p className="travel-empty">No travel photos or videos are available yet.</p>}
      </div>

      <dialog
        ref={dialogRef}
        className="travel-viewer"
        aria-label="Expanded travel media"
        onClose={() => setActiveIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
        onKeyDown={handleViewerKeys}
      >
        <div className="travel-viewer-inner">
          <div className="travel-viewer-toolbar">
            <span aria-live="polite">{activeMedia && `${activeIndex + 1} of ${travelMedia.length}`}</span>
            <button type="button" aria-label="Close viewer" onClick={() => dialogRef.current.close()}>
              <X size={21} aria-hidden="true" />
            </button>
          </div>
          {activeMedia && (
            <figure className="travel-viewer-media">
              {activeMedia.kind === 'video' ? (
                <video
                  key={activeMedia.path}
                  src={activeMedia.url}
                  poster={activeMedia.preview}
                  aria-label={activeMedia.alt}
                  controls
                  muted
                  playsInline
                  preload="metadata"
                  disablePictureInPicture
                  disableRemotePlayback
                  onVolumeChange={({ currentTarget }) => {
                    if (!currentTarget.muted) currentTarget.muted = true
                  }}
                />
              ) : (
                <img src={activeMedia.url} alt={activeMedia.alt} />
              )}
              <figcaption>
                {activeMedia.caption ?? activeMedia.alt}
                {activeMedia.kind === 'video' && (
                  <span className="travel-viewer-muted"><VolumeX size={16} aria-hidden="true" /> Muted</span>
                )}
              </figcaption>
            </figure>
          )}
          {travelMedia.length > 1 && (
            <div className="travel-viewer-navigation">
              <button type="button" aria-label="Previous item" onClick={() => stepMedia(-1)}>
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
              <button type="button" aria-label="Next item" onClick={() => stepMedia(1)}>
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </dialog>
    </main>
  )
}
