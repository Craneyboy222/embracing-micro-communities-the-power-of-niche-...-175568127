import React, { useState } from 'react';

interface CarouselProps {
  images: string[];
}

const Carousel: React.FC<CarouselProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  return (
    <div className="relative">
      <img src={images[currentIndex]} alt="carousel" className="w-full rounded" />
      <button onClick={prevSlide} className="absolute left-0 top-1/2 transform -translate-y-1/2 px-3 py-1 bg-black text-white rounded">
        Prev
      </button>
      <button onClick={nextSlide} className="absolute right-0 top-1/2 transform -translate-y-1/2 px-3 py-1 bg-black text-white rounded">
        Next
      </button>
    </div>
  );
};

export default Carousel;