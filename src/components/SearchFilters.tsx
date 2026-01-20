import type { ChangeEvent } from 'react'

export type SearchFiltersValue = {
  query: string
  minPrice: string
  maxPrice: string
  beds: string
  amenities: string[]
  sort: string
  view: 'grid' | 'list'
}

type SearchFiltersProps = {
  value: SearchFiltersValue
  onChange: (next: SearchFiltersValue) => void
}

const AMENITIES = [
  'Balcony',
  'Parking',
  'Pet friendly',
  'Gym',
  'Pool',
  'Smart lock',
  'Concierge',
]

export default function SearchFilters({ value, onChange }: SearchFiltersProps) {
  const handleChange =
    (field: keyof SearchFiltersValue) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      onChange({ ...value, [field]: event.target.value })
    }

  return (
    <section className="filters">
      <div className="field">
        <label htmlFor="query">Search</label>
        <input
          id="query"
          type="text"
          placeholder="Neighborhood, city, keyword"
          value={value.query}
          onChange={handleChange('query')}
        />
      </div>
      <div className="field">
        <label htmlFor="minPrice">Min price</label>
        <input
          id="minPrice"
          type="number"
          placeholder="1200"
          value={value.minPrice}
          onChange={handleChange('minPrice')}
        />
      </div>
      <div className="field">
        <label htmlFor="maxPrice">Max price</label>
        <input
          id="maxPrice"
          type="number"
          placeholder="3200"
          value={value.maxPrice}
          onChange={handleChange('maxPrice')}
        />
      </div>
      <div className="field">
        <label htmlFor="beds">Beds</label>
        <select id="beds" value={value.beds} onChange={handleChange('beds')}>
          <option value="">Any</option>
          <option value="0">Studio</option>
          <option value="1">1+</option>
          <option value="2">2+</option>
          <option value="3">3+</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="sort">Sort by</label>
        <select id="sort" value={value.sort} onChange={handleChange('sort')}>
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to high</option>
          <option value="price-desc">Price: High to low</option>
          <option value="rating">Top rated</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="view">View</label>
        <select id="view" value={value.view} onChange={handleChange('view')}>
          <option value="grid">Grid</option>
          <option value="list">List</option>
        </select>
      </div>
      <div className="field field--span">
        <label>Amenities</label>
        <div className="amenities">
          {AMENITIES.map((amenity) => (
            <label key={amenity} className="amenity-pill">
              <input
                type="checkbox"
                checked={value.amenities.includes(amenity)}
                onChange={(event) => {
                  const next = event.target.checked
                    ? [...value.amenities, amenity]
                    : value.amenities.filter((item) => item !== amenity)
                  onChange({ ...value, amenities: next })
                }}
              />
              <span>{amenity}</span>
            </label>
          ))}
        </div>
      </div>
    </section>
  )
}
