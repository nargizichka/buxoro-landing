'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import SearchComponent from '../../components/SearchComponent';
import VirtualTourGuide from '../../components/VirtualTourGuide';
import QuizComponent from '../../components/QuizComponent';
import Link from 'next/link';
import { useState } from 'react';

const InteractivePage = () => {
  const [activeSection, setActiveSection] = useState('search');

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      <Header />

      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-12 lg:mb-16">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-emerald-900 mb-4 lg:mb-6">
              Interaktiv Ziyorat
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
              Buxoro ziyoratgohlarini interaktiv formatda o&apos;rganing. Qidiruv, virtual yo&apos;naltiruvchi 
              va bilim sinovi orqali chuqur tushunchaga ega bo&apos;ling.
            </p>
          </div>

          {/* Navigation Tabs */}
          <div className="flex flex-col sm:flex-row justify-center mb-8 lg:mb-12">
            <div className="flex flex-wrap justify-center bg-gray-100 rounded-full p-1 max-w-fit mx-auto">
              <button
                onClick={() => setActiveSection('search')}
                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full font-semibold transition-all text-sm sm:text-base whitespace-nowrap cursor-pointer ${
                  activeSection === 'search'
                    ? 'bg-emerald-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-emerald-600'
                }`}
              >
                <i className="ri-search-line mr-2"></i>
                Qidiruv
              </button>
              <button
                onClick={() => setActiveSection('tours')}
                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full font-semibold transition-all text-sm sm:text-base whitespace-nowrap cursor-pointer ${
                  activeSection === 'tours'
                    ? 'bg-emerald-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-emerald-600'
                }`}
              >
                <i className="ri-route-line mr-2"></i>
                Yo&apos;nalishlar
              </button>
              <button
                onClick={() => setActiveSection('quiz')}
                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full font-semibold transition-all text-sm sm:text-base whitespace-nowrap cursor-pointer ${
                  activeSection === 'quiz'
                    ? 'bg-emerald-600 text-white shadow-lg'
                    : 'text-gray-600 hover:text-emerald-600'
                }`}
              >
                <i className="ri-brain-line mr-2"></i>
                Bilim Sinovi
              </button>
            </div>
          </div>

          {/* Active Section Content */}
          <div className="mb-12 lg:mb-16">
            {activeSection === 'search' && (
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl lg:rounded-3xl"></div>
                <div className="relative bg-black/20 rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-12">
                  <div className="text-center mb-6 lg:mb-8">
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 lg:mb-4">
                      Qidirish Xizmati
                    </h2>
                    <p className="text-white/90 text-base sm:text-lg">
                      Ziyoratgohlarni nom, joy yoki turdagi bo&apos;yicha toping
                    </p>
                  </div>
                  
                  <div className="max-w-2xl mx-auto">
                    <SearchComponent />
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'tours' && (
              <div>
                <VirtualTourGuide />
              </div>
            )}

            {activeSection === 'quiz' && (
              <div>
                <QuizComponent />
              </div>
            )}
          </div>

          {/* Quick Access Features Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 mb-12 lg:mb-16">
            <div 
              className={`bg-white rounded-xl lg:rounded-2xl shadow-lg p-4 lg:p-6 text-center transition-all hover:shadow-xl hover:scale-105 cursor-pointer ${
                activeSection === 'search' ? 'ring-2 ring-emerald-500' : ''
              }`}
              onClick={() => setActiveSection('search')}
            >
              <div className="w-12 h-12 lg:w-16 lg:h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3 lg:mb-4">
                <i className="ri-search-2-line text-emerald-600 text-xl lg:text-2xl"></i>
              </div>
              <h3 className="text-lg lg:text-xl font-semibold text-gray-800 mb-2">Qidiruv</h3>
              <p className="text-gray-600 text-xs lg:text-sm">Tezkor va aniq natijalar</p>
            </div>

            <div 
              className={`bg-white rounded-xl lg:rounded-2xl shadow-lg p-4 lg:p-6 text-center transition-all hover:shadow-xl hover:scale-105 cursor-pointer ${
                activeSection === 'tours' ? 'ring-2 ring-blue-500' : ''
              }`}
              onClick={() => setActiveSection('tours')}
            >
              <div className="w-12 h-12 lg:w-16 lg:h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 lg:mb-4">
                <i className="ri-route-line text-blue-600 text-xl lg:text-2xl"></i>
              </div>
              <h3 className="text-lg lg:text-xl font-semibold text-gray-800 mb-2">Yo&apos;nalishlar</h3>
              <p className="text-gray-600 text-xs lg:text-sm">Tematik sayohat rejalari</p>
            </div>

            <div 
              className={`bg-white rounded-xl lg:rounded-2xl shadow-lg p-4 lg:p-6 text-center transition-all hover:shadow-xl hover:scale-105 cursor-pointer ${
                activeSection === 'quiz' ? 'ring-2 ring-purple-500' : ''
              }`}
              onClick={() => setActiveSection('quiz')}
            >
              <div className="w-12 h-12 lg:w-16 lg:h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3 lg:mb-4">
                <i className="ri-brain-line text-purple-600 text-xl lg:text-2xl"></i>
              </div>
              <h3 className="text-lg lg:text-xl font-semibold text-gray-800 mb-2">Bilim Sinovi</h3>
              <p className="text-gray-600 text-xs lg:text-sm">Bilimlaringizni sinab ko&apos;ring</p>
            </div>

            <Link 
              href="/ziyoratgohlar"
              className="bg-white rounded-xl lg:rounded-2xl shadow-lg p-4 lg:p-6 text-center transition-all hover:shadow-xl hover:scale-105 cursor-pointer"
            >
              <div className="w-12 h-12 lg:w-16 lg:h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3 lg:mb-4">
                <i className="ri-book-open-line text-orange-600 text-xl lg:text-2xl"></i>
              </div>
              <h3 className="text-lg lg:text-xl font-semibold text-gray-800 mb-2">Ko&apos;proq O&apos;rganish</h3>
              <p className="text-gray-600 text-xs lg:text-sm">Barcha ziyoratgohlar</p>
            </Link>
          </div>

          {/* Achievement System */}
          <div className="bg-white rounded-2xl lg:rounded-3xl shadow-lg p-6 lg:p-8 mb-12 lg:mb-16">
            <h2 className="text-2xl lg:text-3xl font-bold text-center text-gray-800 mb-6 lg:mb-8">
              Yutuqlaringiz
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
              <div className="text-center">
                <div className="w-16 h-16 lg:w-20 lg:h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <i className="ri-trophy-line text-green-600 text-2xl lg:text-3xl"></i>
                </div>
                <h3 className="font-semibold text-gray-800 text-sm lg:text-base">Bilim Ustasi</h3>
                <p className="text-gray-600 text-xs">Quiz 80%+ ball</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 lg:w-20 lg:h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <i className="ri-compass-3-line text-blue-600 text-2xl lg:text-3xl"></i>
                </div>
                <h3 className="font-semibold text-gray-800 text-sm lg:text-base">Sayohatchi</h3>
                <p className="text-gray-600 text-xs">3 ta yo&apos;nalish</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 lg:w-20 lg:h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <i className="ri-search-eye-line text-purple-600 text-2xl lg:text-3xl"></i>
                </div>
                <h3 className="font-semibold text-gray-800 text-sm lg:text-base">Tadqiqotchi</h3>
                <p className="text-gray-600 text-xs">10+ qidiruv</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 lg:w-20 lg:h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <i className="ri-star-line text-yellow-600 text-2xl lg:text-3xl"></i>
                </div>
                <h3 className="font-semibold text-gray-800 text-sm lg:text-base">Mukammal</h3>
                <p className="text-gray-600 text-xs">100% to&apos;ldirish</p>
              </div>
            </div>
          </div>

          {/* Statistics Section */}
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl lg:rounded-3xl shadow-lg p-6 lg:p-8 text-white mb-12 lg:mb-16">
            <h2 className="text-2xl lg:text-3xl font-bold text-center mb-8 lg:mb-10">
              Loyiha Statistikasi
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-white mb-2">15+</div>
                <p className="text-white/90 text-sm lg:text-base">Ziyoratgohlar</p>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-white mb-2">3</div>
                <p className="text-white/90 text-sm lg:text-base">Virtual Yo&apos;nalishlar</p>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-white mb-2">25+</div>
                <p className="text-white/90 text-sm lg:text-base">Quiz Savollari</p>
              </div>
              <div className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-white mb-2">5</div>
                <p className="text-white/90 text-sm lg:text-base">Til Variantlari</p>
              </div>
            </div>
          </div>

          {/* Learning Progress */}
          <div className="bg-white rounded-2xl lg:rounded-3xl shadow-lg p-6 lg:p-8">
            <h2 className="text-2xl lg:text-3xl font-bold text-center text-gray-800 mb-6 lg:mb-8">
              O&apos;rganish Jarayoni
            </h2>
            <div className="space-y-4 lg:space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                    <i className="ri-search-line text-emerald-600"></i>
                  </div>
                  <span className="font-medium text-gray-800">Qidiruv Mashqi</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div className="bg-emerald-600 h-2 rounded-full" style={{width: '75%'}}></div>
                  </div>
                  <span className="text-sm text-gray-600">75%</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <i className="ri-route-line text-blue-600"></i>
                  </div>
                  <span className="font-medium text-gray-800">Yo&apos;nalish Ziyorati</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{width: '60%'}}></div>
                  </div>
                  <span className="text-sm text-gray-600">60%</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <i className="ri-brain-line text-purple-600"></i>
                  </div>
                  <span className="font-medium text-gray-800">Bilim Sinovi</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-600 h-2 rounded-full" style={{width: '90%'}}></div>
                  </div>
                  <span className="text-sm text-gray-600">90%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default InteractivePage;