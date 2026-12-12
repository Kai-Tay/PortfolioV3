import SocialIcon from "../../components/SocialIcon";
import { useEffect, useMemo, useRef, useState } from "react";
import { PHOTOGRAPHY } from "../../data/photography";
import { client, urlFor } from "../../sanity";
import "./Photography.css";

function CloseIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>;
}

function ArrowIcon({ direction }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={direction === "previous" ? "m14 6-6 6 6 6" : "m10 6 6 6-6 6"} /></svg>;
}

const photoQuery = /* groq */ `*[_type == "photo" && defined(image.asset)]{
  "id": _id, title, location, image, "category": album->title,
  "ratio": image.asset->metadata.dimensions.aspectRatio,
  camera, focalLength, fNumber, exposureTime
}`;

function preparePhoto(photo) {
  const image = urlFor(photo.image).auto("format").fit("max");
  return {
    ...photo,
    title: photo.title || "Untitled frame",
    category: photo.category || "Uncategorized",
    url: image.width(1920).url(),
    thumbnail: image.width(900).url(),
  };
}

function GalleryLoader() {
  return (
    <div className="gallery-loader" role="status">
      <div className="gallery-loader-content">
        <div className="gallery-loader-camera" aria-hidden="true">
          <span className="gallery-loader-flash" />
          <span className="gallery-loader-lens"><span /></span>
        </div>
        <div className="gallery-loader-photos" aria-hidden="true">
          <span /><span /><span />
        </div>
        <p className="gallery-loader-kicker">DEVELOPING FILM</p>
        <h2>Gathering the good light...</h2>
      </div>
    </div>
  );
}

function PhotoGrid({ photos, onOpen, onUnavailable }) {
  const grid = useRef(null);

  useEffect(() => {
    // Measure the caption too, so longer locations and late image loads reflow the grid.
    const rowHeight = parseFloat(getComputedStyle(grid.current).gridAutoRows);
    const observer = new ResizeObserver(entries => {
      for (const { target, contentRect } of entries) {
        target.style.gridRowEnd = "span " + Math.ceil(contentRect.height / rowHeight);
      }
    });
    for (const item of grid.current.children) observer.observe(item);
    return () => observer.disconnect();
  }, [photos]);

  return (
    <div className="photography-grid" ref={grid}>
      {photos.map((photo, index) => (
        <figure className="photo-card" key={photo.id}>
          <button type="button" className="photo-open-button" onClick={() => onOpen(photo.id)}
            aria-label={`View ${photo.title} larger`}>
            <img src={photo.thumbnail || photo.url} alt={photo.image?.alt || photo.title}
              style={{ aspectRatio: "auto " + (photo.ratio || 1.25) }}
              loading={index < 3 ? "eager" : "lazy"} decoding="async"
              onError={event => {
                if (event.currentTarget.src !== photo.url) event.currentTarget.src = photo.url;
                else onUnavailable(photo.id);
              }} />
          </button>
          <figcaption>{photo.location || photo.title}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function PhotoViewer({ photos, index, onSelect, onClose }) {
  const dialog = useRef(null);
  const touch = useRef(null);
  const photo = photos[index];
  const move = step => onSelect(photos[(index + step + photos.length) % photos.length].id);
  const settings = [
    photo.camera,
    photo.focalLength && photo.focalLength + " mm",
    photo.fNumber && "f/" + photo.fNumber,
    photo.exposureTime && photo.exposureTime + " s",
  ].filter(Boolean);

  useEffect(() => {
    const viewer = dialog.current;
    viewer.showModal();
    return () => viewer.close();
  }, []);

  function swipe(event) {
    if (!touch.current) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - touch.current.clientX;
    const dy = end.clientY - touch.current.clientY;
    touch.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
  }

  return (
    <dialog ref={dialog} aria-labelledby="lightbox-title" className="photo-viewer"
      onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={event => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}>
      <button className="viewer-close pill-link icon-only" type="button" onClick={onClose} aria-label="Close image"><CloseIcon /></button>
      <div className="viewer-stage" onTouchStart={event => {
        touch.current = event.touches.length === 1 ? event.touches[0] : null;
      }} onTouchEnd={swipe}>
        <img key={photo.id} src={photo.thumbnail || photo.url} alt={photo.image?.alt || photo.title}
          onLoad={event => {
            const image = event.currentTarget;
            if (image.src === photo.url) return;
            const full = new Image();
            full.onload = () => { image.src = full.src; };
            full.src = photo.url;
          }}
          onError={event => {
            if (event.currentTarget.src !== photo.url) event.currentTarget.src = photo.url;
          }} />
      </div>
      <div className="viewer-details" aria-live="polite">
        <h2 id="lightbox-title" className="entry-heading">{photo.title}</h2>
        {photo.location && <p>{photo.location}</p>}
        {settings.length > 0 && <p className="tech-stack">{settings.join(" · ")}</p>}
      </div>
      <div className="viewer-controls">
        <button className="pill-link icon-only" type="button" disabled={photos.length < 2} onClick={() => move(-1)} aria-label="Previous image"><ArrowIcon direction="previous" /></button>
        <span>{String(index + 1).padStart(2, "0")} / {photos.length}</span>
        <button className="pill-link icon-only" type="button" disabled={photos.length < 2} onClick={() => move(1)} aria-label="Next image"><ArrowIcon direction="next" /></button>
      </div>
    </dialog>
  );
}

export default function Photography() {
  const [photos, setPhotos] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    client.fetch(photoQuery, {}, { signal: controller.signal, timeout: 5000 })
      .then(data => setPhotos(data.length ? data.map(preparePhoto) : PHOTOGRAPHY))
      .catch(() => {
        if (!controller.signal.aborted) setPhotos(PHOTOGRAPHY);
      });
    return () => controller.abort();
  }, []);

  const filters = [...new Set(["All", ...(photos || []).map(photo => photo.category)])];
  const selected = filters.includes(activeFilter) ? activeFilter : "All";
  const visible = useMemo(() => selected === "All" ? photos :
    photos.filter(photo => photo.category === selected), [selected, photos]);
  const activeIndex = visible?.findIndex(photo => photo.id === activeId);

  return (
    <main className="portfolio-section photography-page">
      <p className="section-title"><span aria-hidden="true">01 /</span> Photography</p>
      <header className="gallery-heading">
        <h1>Out of office,<br />on purpose.</h1>
        <div>
          <p>A few moments worth keeping, from cities, mountains, and everywhere in between.</p>
          <div className="portfolio-links">
            <a className="pill-link" href="https://www.instagram.com/k.ai.jpg/" target="_blank" rel="noopener noreferrer"><SocialIcon label="Instagram" />@k.ai.jpg</a>
          </div>
        </div>
      </header>
      {!photos ? <GalleryLoader /> : photos.length === 0 ? (
        <p role="status">Photos couldn’t load. Please refresh to try again.</p>
      ) : (
        <>
          <div className="photo-filter-bar">
            <div role="group" aria-label="Filter photography collection">
              {filters.map(filter => (
                <button className="pill-link" key={filter} type="button" aria-pressed={selected === filter}
                  onClick={() => setActiveFilter(filter)}>{filter}</button>
              ))}
            </div>
            <span aria-live="polite">{visible.length} {visible.length === 1 ? "photo" : "photos"}</span>
          </div>
          <PhotoGrid photos={visible} onOpen={setActiveId}
            onUnavailable={id => setPhotos(items => items.filter(item => item.id !== id))} />
          {activeIndex >= 0 && <PhotoViewer photos={visible} index={activeIndex}
            onSelect={setActiveId} onClose={() => setActiveId(null)} />}
        </>
      )}
    </main>
  );
}
