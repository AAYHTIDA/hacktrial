import React, { useRef } from "react";

interface CarouselProps {
  images: string[];
  titles: string[];
  onPlay: (index: number) => void;
}

const Carousel: React.FC<CarouselProps> = ({ images, titles, onPlay }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full overflow-x-auto py-4" tabIndex={0} aria-label="Featured Titles Carousel">
      <div
        ref={scrollRef}
        className="flex gap-4 min-w-full px-4"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {images.map((img, idx) => (
          <div
            key={idx}
            className="relative flex-shrink-0 w-80 h-48 rounded-xl overflow-hidden shadow-lg bg-neutral-800"
            style={{ scrollSnapAlign: "center" }}
          >
            <img
              src={img}
              alt={titles[idx]}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center opacity-0 hover:opacity-100 focus-within:opacity-100 transition-opacity duration-300">
              <button
                className="px-6 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                onClick={() => onPlay(idx)}
                tabIndex={0}
                aria-label={`Play ${titles[idx]}`}
              >
                Play
              </button>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-transparent to-transparent px-3 py-2">
              <span className="font-bold text-lg text-white drop-shadow-lg" title={titles[idx]}>{titles[idx]}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
