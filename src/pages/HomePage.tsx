import { useMemo, useState } from 'react'
import ListingCard from '../components/ListingCard'
import SearchFilters, {
  type SearchFiltersValue,
} from '../components/SearchFilters'
import { listings } from '../data/listings'

const defaultFilters: SearchFiltersValue = {
  query: '',
  minPrice: '',
  maxPrice: '',
  beds: '',
}

export default function HomePage() {
  const [filters, setFilters] = useState<SearchFiltersValue>(defaultFilters)

  const results = useMemo(() => {
    const query = filters.query.trim().toLowerCase()
    const minPrice = filters.minPrice ? Number(filters.minPrice) : undefined
    const maxPrice = filters.maxPrice ? Number(filters.maxPrice) : undefined
    const beds = filters.beds ? Number(filters.beds) : undefined

    return listings.filter((listing) => {
      if (
        query &&
        !`${listing.title} ${listing.location}`.toLowerCase().includes(query)
      ) {
        return false
      }
      if (minPrice && listing.price < minPrice) return false
      if (maxPrice && listing.price > maxPrice) return false
      if (beds !== undefined && listing.beds < beds) return false
      return true
    })
  }, [filters])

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
        </div>
      </div>
      <SearchFilters value={filters} onChange={setFilters} />
      <div className="grid">
        {results.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
    </section>
  )
}
