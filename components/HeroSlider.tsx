
'use client';

import { useState, useEffect } from 'react';
import { useTranslation } from '@/lib/i18n';

const HeroSlider = () => {
  const heroTranslations = useTranslation('hero');
  
  const slides = [
    {
      id: 1,
      title: heroTranslations.title1,
      subtitle: heroTranslations.subtitle1,
      description: heroTranslations.description1,
      image: "https://readdy.ai/api/search-image?query=Beautiful%20Islamic%20architecture%20of%20ancient%20Bukhara%20city%20with%20traditional%20blue%20domes%20and%20minarets%20against%20golden%20sunset%20sky%2C%20ornate%20geometric%20patterns%2C%20peaceful%20atmosphere%2C%20architectural%20masterpiece%2C%20cultural%20heritage%20site&width=1200&height=800&seq=hero1&orientation=landscape"
    },
    {
      id: 2,
      title: heroTranslations.title2,
      subtitle: heroTranslations.subtitle2,
      description: heroTranslations.description2,
      image: "https://readdy.ai/api/search-image?query=Ancient%20Islamic%20shrine%20interior%20with%20intricate%20geometric%20patterns%2C%20beautiful%20calligraphy%2C%20golden%20decorations%2C%20peaceful%20prayer%20hall%2C%20traditional%20Islamic%20art%2C%20spiritual%20atmosphere%2C%20ornate%20mihrab&width=1200&height=800&seq=hero2&orientation=landscape"
    },
    {
      id: 3,
      title: heroTranslations.title3,
      subtitle: heroTranslations.subtitle3,
      description: heroTranslations.description3,
      image: "https://readdy.ai/api/search-image?query=Serene%20Islamic%20courtyard%20with%20fountain%2C%20traditional%20architecture%2C%20peaceful%20garden%2C%20spiritual%20atmosphere%2C%20pilgrims%20in%20traditional%20dress%2C%20golden%20hour%20lighting%2C%20cultural%20heritage&width=1200&height=800&seq=hero3&orientation=landscape"
    }
  ];
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative h-[80vh] md:h-[90vh] lg:h-screen overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.image})` }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
          
          <div className="relative z-10 h-full flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
              <div className="max-w-2xl">
                <h2 className="text-emerald-300 text-sm sm:text-base md:text-xl font-medium mb-2 sm:mb-4">
                  {slide.subtitle}
                </h2>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-3 sm:mb-6 leading-tight">
                  {slide.title}
                </h1>
                <p className="text-white/90 text-sm sm:text-base md:text-xl leading-relaxed mb-4 sm:mb-8 max-w-xs sm:max-w-none">
                  {slide.description}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 rounded-full font-semibold text-sm sm:text-base md:text-lg transition-colors whitespace-nowrap cursor-pointer">
                    {heroTranslations.view3D}
                  </button>
                  <button className="border-2 border-white text-white hover:bg-white hover:text-emerald-900 px-5 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 rounded-full font-semibold text-sm sm:text-base md:text-lg transition-colors whitespace-nowrap cursor-pointer">
                    {heroTranslations.shrinesBtn}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={prevSlide}
        className="absolute left-2 sm:left-4 md:left-6 top-1/2 transform -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors cursor-pointer z-20"
      >
        <i className="ri-arrow-left-line text-white text-sm sm:text-base md:text-xl"></i>
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-2 sm:right-4 md:right-6 top-1/2 transform -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors cursor-pointer z-20"
      >
        <i className="ri-arrow-right-line text-white text-sm sm:text-base md:text-xl"></i>
      </button>

      <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 sm:space-x-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-colors cursor-pointer ${
              index === currentSlide ? 'bg-emerald-400' : 'bg-white/50'
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
