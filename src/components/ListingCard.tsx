import { Link } from 'react-router-dom'
import type { Listing } from '../data/listings'

type ListingCardProps = {
  listing: Listing
}

export default function ListingCard({ listing }: ListingCardProps) {
  return (
    <article className="listing-card">
      <img src={listing.images[0]} alt={listing.title} />
      <div className="listing-card__body">
        <div className="listing-card__heading">
          <h3>{listing.title}</h3>
          <p className="price">${listing.price.toLocaleString()}</p>
        </div>
        <p className="muted">{listing.location}</p>
        <p className="meta">
          {listing.beds === 0 ? 'Studio' : `${listing.beds} beds`} ·{' '}
          {listing.baths} bath · {listing.sqft} sqft
        </p>
        <Link className="button" to={`/listing/${listing.id}`}>
          View details
        </Link>
      </div>
    </article>
  )
}
