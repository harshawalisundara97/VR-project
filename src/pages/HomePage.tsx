import { useMemo, useState } from 'react'
import ListingCard from '../components/ListingCard'
import InquiryModal from '../components/InquiryModal'
import SearchFilters, {
  type SearchFiltersValue,
} from '../components/SearchFilters'
import { listings, type Listing } from '../data/listings'

const defaultFilters: SearchFiltersValue = {
  query: '',
  minPrice: '',
  maxPrice: '',
  beds: '',
  amenities: [],
  sort: 'featured',
  view: 'grid',
}

export default function HomePage() {
  const [filters, setFilters] = useState<SearchFiltersValue>(defaultFilters)
  const [favorites, setFavorites] = useState<string[]>(() => {
    const stored = window.localStorage.getItem('favorites')
    return stored ? JSON.parse(stored) : []
  })
  const [inquiryListing, setInquiryListing] = useState<Listing | null>(null)

  const results = useMemo(() => {
    const query = filters.query.trim().toLowerCase()
    const minPrice = filters.minPrice ? Number(filters.minPrice) : undefined
    const maxPrice = filters.maxPrice ? Number(filters.maxPrice) : undefined
    const beds = filters.beds ? Number(filters.beds) : undefined
    const amenities = filters.amenities

    let filtered = listings.filter((listing) => {
      if (
        query &&
        !`${listing.title} ${listing.location}`.toLowerCase().includes(query)
      ) {
        return false
      }
      if (minPrice && listing.price < minPrice) return false
      if (maxPrice && listing.price > maxPrice) return false
      if (beds !== undefined && listing.beds < beds) return false
      if (amenities.length && !amenities.every((item) => listing.amenities.includes(item))) {
        return false
      }
      return true
    })

    switch (filters.sort) {
      case 'price-asc':
        filtered = [...filtered].sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        filtered = [...filtered].sort((a, b) => b.price - a.price)
        break
      case 'rating':
        filtered = [...filtered].sort((a, b) => b.rating - a.rating)
        break
      default:
        break
    }

    return filtered
  }, [filters])

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
      window.localStorage.setItem('favorites', JSON.stringify(next))
      return next
    })
  }

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <h1>Find your next apartment</h1>
          <p className="muted">
            Browse listings and walk through rooms in 3D.
          </p>
        </div>
        <div className="stats">
          <span>{results.length} results</span>
          <span className="stats-dot">•</span>
          <span>{favorites.length} saved</span>
        </div>
      </div>
      <SearchFilters value={filters} onChange={setFilters} />
      <div className={filters.view === 'grid' ? 'grid' : 'list'}>
        {results.map((listing) => (
          <ListingCard
            key={listing.id}
            listing={listing}
            isFavorite={favorites.includes(listing.id)}
            onToggleFavorite={handleToggleFavorite}
            onInquire={setInquiryListing}
          />
        ))}
      </div>
      <InquiryModal
        listing={inquiryListing}
        onClose={() => setInquiryListing(null)}
      />
    </section>
  )
}
