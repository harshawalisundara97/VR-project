import type { ChangeEvent } from 'react'

export type SearchFiltersValue = {
  query: string
  minPrice: string
  maxPrice: string
  beds: string
}

type SearchFiltersProps = {
  value: SearchFiltersValue
  onChange: (next: SearchFiltersValue) => void
}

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
    </section>
  )
}
