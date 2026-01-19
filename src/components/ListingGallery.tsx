type ListingGalleryProps = {
  images: string[]
}

export default function ListingGallery({ images }: ListingGalleryProps) {
  return (
    <div className="gallery">
      {images.map((image) => (
        <img key={image} src={image} alt="Apartment preview" />
      ))}
    </div>
  )
}
