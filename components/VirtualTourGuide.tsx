
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface Tour {
  id: number;
  title: string;
  description: string;
  duration: string;
  stops: number;
  difficulty: string;
  image: string;
  route: number[];
  highlights: string[];
}

const tours: Tour[] = [
  {
    id: 1,
    title: "Sufi Avliyolar Ziyorati",
    description: "Naqshbandiya tariqati pirlarining maqbaralari va ruhiy mekonlari",
    duration: "45 daqiqa",
    stops: 4,
    difficulty: "Oson",
    image: "https://readdy.ai/api/search-image?query=Spiritual%20Sufi%20pilgrimage%20route%20in%20Bukhara%20with%20multiple%20mausoleums%2C%20peaceful%20atmosphere%2C%20traditional%20Islamic%20architecture%2C%20guided%20tour%20concept%2C%20serene%20environment&width=600&height=400&seq=tour1&orientation=landscape",
    route: [1, 2, 4, 5],
    highlights: ["Bahouddin Naqshband maqbarasi", "Sufi an'analari", "Ma'naviy atmosfera", "Tarixiy hikoyalar"]
  },
  {
    id: 2,
    title: "Buxoro Me'morchilik Durdonalari",
    description: "Eng mashhur me'moriy yodgorliklar va ularning noyob xususiyatlari",
    duration: "60 daqiqa",
    stops: 6,
    difficulty: "O'rta",
    image: "https://readdy.ai/api/search-image?query=Beautiful%20architectural%20tour%20of%20Bukhara%20monuments%2C%20Islamic%20architecture%20masterpieces%2C%20historical%20buildings%2C%20cultural%20heritage%20sites%2C%20detailed%20craftsmanship&width=600&height=400&seq=tour2&orientation=landscape",
    route: [1, 2, 3, 4, 5, 6],
    highlights: ["Kolon minorasi", "Me'moriy uslublar", "Bezak san'ati", "Qurilish texnologiyalari"]
  },
  {
    id: 3,
    title: "Qadimiy Nekropollar",
    description: "Tarixiy qabristonlar, maqbaralar va ularning ma'naviy ahamiyati",
    duration: "30 daqiqa",
    stops: 3,
    difficulty: "Oson",
    image: "https://readdy.ai/api/search-image?query=Ancient%20necropolis%20and%20cemetery%20tour%20in%20Bukhara%2C%20historical%20burial%20sites%2C%20traditional%20Islamic%20tombs%2C%20spiritual%20journey%2C%20peaceful%20landscape&width=600&height=400&seq=tour3&orientation=landscape",
    route: [2, 3, 6],
    highlights: ["Qadimiy maqbaralar", "Dafn marosimlari", "Yozuv san'ati", "Tarixiy shaxsiyatlar"]
  }
];

const VirtualTourGuide = () => {
  const [selectedTour, setSelectedTour] = useState<number | null>(null);
  const [isStarting, setIsStarting] = useState(false);

  const startTour = async (tourId: number) => {
    setIsStarting(true);
    const tour = tours.find(t => t.id === tourId);
    
    if (tour && tour.route.length > 0) {
      // Simulate loading
      setTimeout(() => {
        window.location.href = `/ziyoratgoh/${tour.route[0]}?tour=${tourId}`;
      }, 1000);
    }
  };

  const toggleTourDetails = (tourId: number) => {
    setSelectedTour(selectedTour === tourId ? null : tourId);
  };

  return (
    <div className="bg-white rounded-2xl lg:rounded-3xl shadow-lg p-6 lg:p-8">
      <div className="text-center mb-6 lg:mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-emerald-900 mb-3 lg:mb-4">
          Virtual Sayohat Yo&apos;nalishlari
        </h2>
        <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
          Buxoro ziyoratgohlarini tematik yo&apos;nalishlar bo&apos;yicha kashf eting
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
        {tours.map((tour) => (
          <div key={tour.id} className="border border-gray-200 rounded-xl lg:rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300">
            <div className="relative h-40 sm:h-48">
              <Image
                src={tour.image}
                alt={tour.title}
                width={600}
                height={400}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute top-4 left-4 bg-emerald-600 text-white px-3 py-1 rounded-full text-xs sm:text-sm font-medium">
                {tour.stops} to&apos;xtash
              </div>
              <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-xs sm:text-sm">
                {tour.difficulty}
              </div>
            </div>

            <div className="p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">{tour.title}</h3>
              <p className="text-gray-600 mb-4 text-xs sm:text-sm leading-relaxed">
                {tour.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-500 mb-4">
                <div className="flex items-center">
                  <i className="ri-time-line mr-1"></i>
                  {tour.duration}
                </div>
                <div className="flex items-center">
                  <i className="ri-map-pin-line mr-1"></i>
                  {tour.stops} joy
                </div>
              </div>

              {/* Tour Details Toggle */}
              <div className="mb-4">
                <button
                  onClick={() => toggleTourDetails(tour.id)}
                  className="flex items-center text-emerald-600 hover:text-emerald-700 text-sm font-medium transition-colors cursor-pointer"
                >
                  <i className={`ri-${selectedTour === tour.id ? 'subtract' : 'add'}-line mr-1`}></i>
                  {selectedTour === tour.id ? 'Yashirish' : "Ko'proq ma'lumot"}
                </button>

                {selectedTour === tour.id && (
                  <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold text-gray-800 mb-2 text-sm">Asosiy joylar:</h4>
                    <ul className="space-y-1">
                      {tour.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-center text-xs text-gray-600">
                          <i className="ri-check-line text-emerald-600 mr-2 text-sm"></i>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <button
                onClick={() => startTour(tour.id)}
                disabled={isStarting}
                className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white py-3 rounded-full font-semibold transition-colors cursor-pointer text-sm sm:text-base whitespace-nowrap flex items-center justify-center"
              >
                {isStarting ? (
                  <>
                    <i className="ri-loader-4-line animate-spin mr-2"></i>
                    Tayyorlanmoqda...
                  </>
                ) : (
                  <>
                    <i className="ri-play-circle-line mr-2"></i>
                    Sayohatni Boshlash
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 lg:mt-8 text-center">
        <Link 
          href="/ziyoratgohlar" 
          className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-3 rounded-full font-semibold transition-colors cursor-pointer text-sm sm:text-base whitespace-nowrap"
        >
          <i className="ri-book-open-line mr-2"></i>
          Ko&apos;proq O&apos;rganish
        </Link>
      </div>

      {/* Tour Progress Modal */}
      {isStarting && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-sm w-full text-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-loader-4-line text-emerald-600 text-2xl animate-spin"></i>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Sayohat Tayyorlanmoqda</h3>
            <p className="text-gray-600 text-sm">Virtual ziyorat uchun materiallar yuklanmoqda...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default VirtualTourGuide;
