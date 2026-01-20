import { useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ApartmentViewer from '../components/ApartmentViewer'
import InquiryModal from '../components/InquiryModal'
import ListingGallery from '../components/ListingGallery'
import { listings } from '../data/listings'

export default function ListingPage() {
  const { id } = useParams<{ id: string }>()
  const viewerRef = useRef<HTMLDivElement | null>(null)
  const [favorites, setFavorites] = useState<string[]>(() => {
    const stored = window.localStorage.getItem('favorites')
    return stored ? JSON.parse(stored) : []
  })
  const [inquiryOpen, setInquiryOpen] = useState(false)

  const listing = useMemo(
    () => listings.find((item) => item.id === id),
    [id],
  )

  if (!listing) {
    return (
      <section className="page">
        <Link to="/" className="text-link">
          ← Back to listings
        </Link>
        <h2>Listing not found</h2>
      </section>
    )
  }

  const handleEnterTour = () => {
    viewerRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const isFavorite = favorites.includes(listing.id)
  const handleToggleFavorite = () => {
    setFavorites((prev) => {
      const next = prev.includes(listing.id)
        ? prev.filter((item) => item !== listing.id)
        : [...prev, listing.id]
      window.localStorage.setItem('favorites', JSON.stringify(next))
      return next
    })
  }

  const mapSrc = (() => {
    const { lat, lng } = listing.coordinates
    const delta = 0.02
    const left = lng - delta
    const right = lng + delta
    const top = lat + delta
    const bottom = lat - delta
    return `https://www.openstreetmap.org/export/embed.html?bbox=${left}%2C${bottom}%2C${right}%2C${top}&layer=mapnik&marker=${lat}%2C${lng}`
  })()

  return (
    <section className="page">
      <Link to="/" className="text-link">
        ← Back to listings
      </Link>
      <div className="listing-hero">
        <div>
          <h1>{listing.title}</h1>
          <p className="muted">{listing.location}</p>
          <div className="rating-row">
            <span className="rating-badge">★ {listing.rating.toFixed(1)}</span>
            <span className="muted">Top rated</span>
          </div>
          <p className="price">${listing.price.toLocaleString()}</p>
          <p className="meta">
            {listing.beds === 0 ? 'Studio' : `${listing.beds} beds`} ·{' '}
            {listing.baths} bath · {listing.sqft} sqft
          </p>
          <div className="chips">
            {listing.amenities.map((amenity) => (
              <span key={amenity} className="chip">
                {amenity}
              </span>
            ))}
          </div>
        </div>
        <div className="hero-actions">
          <button
            type="button"
            className={`favorite ${isFavorite ? 'favorite--active' : ''}`}
            onClick={handleToggleFavorite}
          >
            {isFavorite ? 'Saved' : 'Save'}
          </button>
          <a className="button ghost" href={listing.brochureUrl} download>
            Download brochure
          </a>
          <button
            type="button"
            className="button ghost"
            onClick={() => setInquiryOpen(true)}
          >
            Inquire
          </button>
          <button className="button primary" onClick={handleEnterTour}>
            Enter 3D tour
          </button>
        </div>
      </div>
      <ListingGallery images={listing.images} />
      <p className="description">{listing.description}</p>
      <section className="detail-grid">
        <div className="detail-card">
          <h3>Floor plan</h3>
          <img
            className="floorplan"
            src={listing.floorPlanImage}
            alt="Floor plan"
          />
        </div>
        <div className="detail-card">
          <h3>360° tour</h3>
          <iframe
            className="tour-embed"
            src={listing.tour360Url}
            loading="lazy"
            allowFullScreen
            title="360 tour"
          />
        </div>
      </section>
      <section className="detail-grid">
        <div className="detail-card">
          <h3>Availability</h3>
          <table className="availability">
            <thead>
              <tr>
                <th>Unit</th>
                <th>Size</th>
                <th>Price</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {listing.units.map((unit) => (
                <tr key={unit.type}>
                  <td>{unit.type}</td>
                  <td>{unit.size} sqft</td>
                  <td>${unit.price.toLocaleString()}</td>
                  <td>{unit.availability}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="detail-card">
          <h3>Location</h3>
          <iframe
            className="map-embed"
            src={mapSrc}
            loading="lazy"
            title="Map"
          />
        </div>
      </section>
      <div ref={viewerRef} className="viewer-section">
        <h2>3D Walkthrough</h2>
        <ApartmentViewer />
      </div>
      <InquiryModal
        listing={inquiryOpen ? listing : null}
        onClose={() => setInquiryOpen(false)}
      />
    </section>
  )
}
