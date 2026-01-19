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
  },
]
