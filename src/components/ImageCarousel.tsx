import { useState } from 'react'

type ImageCarouselProps = {
  images: string[]
  title: string
}

export default function ImageCarousel({ images, title }: ImageCarouselProps) {
  const [index, setIndex] = useState(0)

  const handlePrev = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    setIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const handleNext = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    setIndex((prev) => (prev + 1) % images.length)
  }

  return (
    <div className="carousel">
      <img src={images[index]} alt={`${title} ${index + 1}`} />
      {images.length > 1 && (
        <>
          <button className="carousel-btn left" onClick={handlePrev} type="button">
            ‹
          </button>
          <button className="carousel-btn right" onClick={handleNext} type="button">
            ›
          </button>
          <div className="carousel-dots">
            {images.map((_, dotIndex) => (
              <span
                key={`${title}-${dotIndex}`}
                className={dotIndex === index ? 'dot active' : 'dot'}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
