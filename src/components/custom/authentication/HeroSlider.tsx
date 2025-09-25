import { useState, useEffect } from 'react';
import { ImageWithFallback } from './ImageWithFallback';

interface SlideData {
  id: number;
  title: string;
  subtitle: string;
  backgroundImage: string;
  textColor: string;
}

const slides: SlideData[] = [
  {
    id: 1,
    title: "Hello there 👋,\nwelcome!",
    subtitle: "Where smarter living starts. Explore, manage, and connect — all in one place.",
    backgroundImage: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=800&fit=crop&crop=center",
    textColor: "text-white"
  },
  {
    id: 2,
    title: "Connect with your\nneighbors",
    subtitle: "Build meaningful relationships and create a stronger community together.",
    backgroundImage: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=800&fit=crop&crop=center",
    textColor: "text-white"
  },
  {
    id: 3,
    title: "Smart home\nmanagement",
    subtitle: "Control and monitor your home effortlessly with our integrated smart solutions.",
    backgroundImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=800&fit=crop&crop=center",
    textColor: "text-white"
  }
];

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    // Resume auto-play after 10 seconds of manual interaction
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="w-full h-full relative p-9 lg:p-11 xl:p-13 bg-[rgba(255,255,255,1)]">
      {/* Slider Container - Full width and height */}
      <div className="w-full h-full relative overflow-hidden rounded-2xl shadow-lg">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-500 ease-in-out ${index === currentSlide
              ? 'opacity-100 transform translate-x-0'
              : index < currentSlide
                ? 'opacity-0 transform -translate-x-full'
                : 'opacity-0 transform translate-x-full'
              }`}
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <ImageWithFallback
                src={slide.backgroundImage}
                alt={`Slide ${slide.id} background`}
                className="w-full h-full object-cover"
              />
              {/* Gradient overlay for better text readability */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/100 to-black/0"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 flex items-start justify-start h-full p-8 lg:p-12 xl:p-16 pt-16 lg:pt-20 xl:pt-24">
              <div className="text-left max-w-2xl">
                <h1 className={`text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 leading-tight whitespace-pre-line ${slide.textColor}`}>
                  {slide.title}
                </h1>
                <p className={`text-lg leading-relaxed opacity-90 ${slide.textColor}`}>
                  {slide.subtitle}
                </p>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 lg:left-6 top-1/2 transform -translate-y-1/2 w-10 h-10 lg:w-12 lg:h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors z-20"
          aria-label="Previous slide"
        >
          <svg className="w-5 h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 lg:right-6 top-1/2 transform -translate-y-1/2 w-10 h-10 lg:w-12 lg:h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors z-20"
          aria-label="Next slide"
        >
          <svg className="w-5 h-5 lg:w-6 lg:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Slide Counter */}
        <div className="absolute top-4 lg:top-6 right-4 lg:right-6 bg-black/30 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm z-20">
          {currentSlide + 1} / {slides.length}
        </div>

        {/* Dot indicators for slider */}
        <div className="absolute bottom-6 lg:bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 lg:w-3 lg:h-3 rounded-full transition-colors duration-300 ${index === currentSlide ? 'bg-white' : 'bg-white/40 hover:bg-white/60'
                }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>

  );
}