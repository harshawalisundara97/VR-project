export type Listing = {
  id: string
  title: string
  location: string
  price: number
  beds: number
  baths: number
  sqft: number
  images: string[]
  description: string
  amenities: string[]
  rating: number
  status: 'Ready' | 'SellingFast' | 'SoldOut'
  brochureUrl: string
  floorPlanImage: string
  tour360Url: string
  coordinates: { lat: number; lng: number }
  units: {
    type: string
    size: number
    price: number
    availability: string
  }[]
}

export const listings: Listing[] = [
  {
    id: 'sunset-101',
    title: 'Sunset View Loft',
    location: 'Downtown, Austin',
    price: 1850,
    beds: 1,
    baths: 1,
    sqft: 780,
    images: ['/images/loft-1.svg', '/images/loft-2.svg', '/images/loft-3.svg'],
    description:
      'Bright loft with skyline views, modern finishes, and an open living space.',
    amenities: ['Pet friendly', 'Gym', 'Rooftop', 'Smart lock'],
    rating: 4.7,
    status: 'SellingFast',
    brochureUrl: '/brochures/sunset-loft.txt',
    floorPlanImage: '/images/floorplan-1.svg',
    tour360Url:
      'https://www.google.com/maps/embed?pb=!4v1710000000000!6m8!1m7!1sCAoSLEFGMVFpcE9hRU4zMU5xNGF1eU1kZ3VYQnVYelR5a3d2cERoS0xvNFhO!2m2!1d30.2672!2d-97.7431!3f10!4f0!5f0.7820865974627469',
    coordinates: { lat: 30.2672, lng: -97.7431 },
    units: [
      { type: 'Studio', size: 520, price: 1350, availability: 'Available' },
      { type: '1 Bed', size: 780, price: 1850, availability: 'Limited' },
      { type: '2 Bed', size: 980, price: 2350, availability: 'Waitlist' },
    ],
  },
  {
    id: 'bayline-204',
    title: 'Bayline Two Bedroom',
    location: 'Waterfront, San Diego',
    price: 2950,
    beds: 2,
    baths: 2,
    sqft: 1150,
    images: ['/images/bay-1.svg', '/images/bay-2.svg', '/images/bay-3.svg'],
    description:
      'Two-bedroom apartment with balcony access, spacious kitchen, and coastal light.',
    amenities: ['Balcony', 'Parking', 'Pool', 'Pet friendly'],
    rating: 4.9,
    status: 'Ready',
    brochureUrl: '/brochures/bayline.txt',
    floorPlanImage: '/images/floorplan-2.svg',
    tour360Url:
      'https://www.google.com/maps/embed?pb=!4v1710000000001!6m8!1m7!1sCAoSLEFGMVFpcE9qRXhJcXdxQ25uT2JmR19IbXJtU2p4ajV2V2R3dHd5c3Fk!2m2!1d32.7157!2d-117.1611!3f10!4f0!5f0.7820865974627469',
    coordinates: { lat: 32.7157, lng: -117.1611 },
    units: [
      { type: '2 Bed', size: 1150, price: 2950, availability: 'Available' },
      { type: '2 Bed + Den', size: 1280, price: 3350, availability: 'Limited' },
    ],
  },
  {
    id: 'cedar-320',
    title: 'Cedar Townhome',
    location: 'Midtown, Denver',
    price: 2450,
    beds: 2,
    baths: 2,
    sqft: 980,
    images: ['/images/cedar-1.svg', '/images/cedar-2.svg'],
    description:
      'Warm, modern townhome with flexible office nook and upgraded appliances.',
    amenities: ['Parking', 'EV charging', 'Private patio', 'Smart lock'],
    rating: 4.6,
    status: 'SellingFast',
    brochureUrl: '/brochures/cedar.txt',
    floorPlanImage: '/images/floorplan-3.svg',
    tour360Url:
      'https://www.google.com/maps/embed?pb=!4v1710000000002!6m8!1m7!1sCAoSLEFGMVFpcE9uRzM5NklrT1NzMmxIM2FXcEVab2djbHJXcDNYdG1UQjNj!2m2!1d39.7392!2d-104.9903!3f10!4f0!5f0.7820865974627469',
    coordinates: { lat: 39.7392, lng: -104.9903 },
    units: [
      { type: '2 Bed', size: 980, price: 2450, availability: 'Available' },
      { type: '3 Bed', size: 1250, price: 2950, availability: 'Limited' },
    ],
  },
  {
    id: 'ivy-415',
    title: 'Ivy Court Studio',
    location: 'Uptown, Chicago',
    price: 1450,
    beds: 0,
    baths: 1,
    sqft: 520,
    images: ['/images/ivy-1.svg', '/images/ivy-2.svg'],
    description:
      'Compact studio with smart storage and quick access to transit and parks.',
    amenities: ['Gym', 'Concierge', 'Package room', 'Bike storage'],
    rating: 4.4,
    status: 'SoldOut',
    brochureUrl: '/brochures/ivy.txt',
    floorPlanImage: '/images/floorplan-4.svg',
    tour360Url:
      'https://www.google.com/maps/embed?pb=!4v1710000000003!6m8!1m7!1sCAoSLEFGMVFpcE9kZzN6SGtEak5GclR3dTZ6eE9rS29Qd3lOV3o5cTdwUlF1!2m2!1d41.8781!2d-87.6298!3f10!4f0!5f0.7820865974627469',
    coordinates: { lat: 41.8781, lng: -87.6298 },
    units: [
      { type: 'Studio', size: 520, price: 1450, availability: 'Waitlist' },
      { type: 'Studio+', size: 610, price: 1650, availability: 'Waitlist' },
    ],
  },
]
