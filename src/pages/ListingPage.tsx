import { useMemo, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import ApartmentViewer from '../components/ApartmentViewer'
import ListingGallery from '../components/ListingGallery'
import { listings } from '../data/listings'

export default function ListingPage() {
  const { id } = useParams<{ id: string }>()
  const viewerRef = useRef<HTMLDivElement | null>(null)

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

  return (
    <section className="page">
      <Link to="/" className="text-link">
        ← Back to listings
      </Link>
      <div className="listing-hero">
        <div>
          <h1>{listing.title}</h1>
          <p className="muted">{listing.location}</p>
          <p className="price">${listing.price.toLocaleString()}</p>
          <p className="meta">
            {listing.beds === 0 ? 'Studio' : `${listing.beds} beds`} ·{' '}
            {listing.baths} bath · {listing.sqft} sqft
          </p>
        </div>
        <button className="button primary" onClick={handleEnterTour}>
          Enter 3D tour
        </button>
      </div>
      <ListingGallery images={listing.images} />
      <p className="description">{listing.description}</p>
      <div ref={viewerRef} className="viewer-section">
        <h2>3D Walkthrough</h2>
        <ApartmentViewer />
      </div>
    </section>
  )
}
