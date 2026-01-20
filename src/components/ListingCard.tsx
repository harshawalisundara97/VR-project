import { Link } from 'react-router-dom'
import type { Listing } from '../data/listings'
import ImageCarousel from './ImageCarousel'

type ListingCardProps = {
  listing: Listing
  isFavorite: boolean
  onToggleFavorite: (id: string) => void
  onInquire: (listing: Listing) => void
}

export default function ListingCard({
  listing,
  isFavorite,
  onToggleFavorite,
  onInquire,
}: ListingCardProps) {
  return (
    <article className="listing-card">
      <div className="listing-card__media">
        <ImageCarousel images={listing.images} title={listing.title} />
        <span className={`status-badge status-${listing.status}`}>
          {listing.status === 'SellingFast' ? 'Selling fast' : listing.status}
        </span>
        <button
          type="button"
          className={`favorite ${isFavorite ? 'favorite--active' : ''}`}
          onClick={() => onToggleFavorite(listing.id)}
          aria-label={isFavorite ? 'Remove favorite' : 'Save favorite'}
        >
          ♥
        </button>
        <div className="card-actions">
          <Link className="button primary" to={`/listing/${listing.id}`}>
            3D tour
          </Link>
          <a className="button ghost" href={listing.brochureUrl} download>
            Brochure
          </a>
          <button
            type="button"
            className="button ghost"
            onClick={() => onInquire(listing)}
          >
            Inquire
          </button>
        </div>
      </div>
      <div className="listing-card__body">
        <div className="listing-card__heading">
          <h3>{listing.title}</h3>
          <div className="rating-badge">★ {listing.rating.toFixed(1)}</div>
        </div>
        <p className="muted">{listing.location}</p>
        <p className="meta">
          {listing.beds === 0 ? 'Studio' : `${listing.beds} beds`} ·{' '}
          {listing.baths} bath · {listing.sqft} sqft
        </p>
        <p className="price">${listing.price.toLocaleString()}</p>
        <div className="chips">
          {listing.amenities.slice(0, 3).map((amenity) => (
            <span key={amenity} className="chip">
              {amenity}
            </span>
          ))}
        </div>
        <Link className="button" to={`/listing/${listing.id}`}>
          View details
        </Link>
      </div>
    </article>
  )
}
