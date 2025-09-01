'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage, useTranslation } from '@/lib/i18n';
import Image from 'next/image';
import { getImageUrl } from '@/lib/api';
import { useShrines } from '@/lib/hooks';

const ThreeDPage = () => {
  const { currentLanguage } = useLanguage();
  const threeDTranslations = useTranslation('threeDPage');
  const { shrines, loading, error } = useShrines();
  
  const handleOpen3D = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      <Header />
      
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-12 lg:mb-16">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-emerald-900 mb-4 lg:mb-6">
              {threeDTranslations.pageTitle}
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
              {threeDTranslations.pageDescription}
            </p>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-16 h-16 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin mb-4"></div>
              <p className="text-gray-600 text-lg">Loading shrines...</p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center mb-8">
              <div className="text-red-600 text-xl mb-2">
                <i className="ri-error-warning-line mr-2"></i>
                Error
              </div>
              <p className="text-gray-700">{error}</p>
              <button 
                onClick={() => window.location.reload()} 
                className="mt-4 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Try Again
              </button>
            </div>
          )}

          {/* 3D Cards Grid */}
          {!loading && !error && shrines.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
              {shrines.map((shrine) => (
                <div key={shrine._id} className="group">
                  <div 
                    className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
                    onClick={() => handleOpen3D(shrine.threeD)}
                  >
                    <div className="relative h-56 sm:h-64 overflow-hidden">
                      <Image 
                        src={getImageUrl(shrine.mainImage)}
                        alt={shrine.name[currentLanguage as keyof typeof shrine.name] || ''}
                        width={400}
                        height={300}
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                      <div className="absolute inset-0 bg-emerald-900/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      
                      {/* 3D Badge */}
                      <div className="absolute top-3 sm:top-4 right-3 sm:right-4">
                        <div className="bg-emerald-600 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium flex items-center space-x-1">
                          <i className="ri-3d-view-line"></i>
                          <span>3D</span>
                        </div>
                      </div>

                      {/* Play Button Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 sm:p-6">
                          <i className="ri-play-circle-line text-white text-3xl sm:text-5xl"></i>
                        </div>
                      </div>

                      {/* Title and Instruction */}
                      <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
                        <h3 className="text-white text-lg sm:text-xl font-bold mb-1 sm:mb-2 line-clamp-2">
                          {shrine.name[currentLanguage as keyof typeof shrine.name] || ''}
                        </h3>
                        <div className="flex items-center space-x-2 text-white/80 text-xs sm:text-sm">
                          <i className="ri-cursor-line flex-shrink-0"></i>
                          <span className="truncate">{threeDTranslations.clickToView}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Card Footer */}
                    <div className="p-4 sm:p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 sm:w-10 sm:h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                            <i className="ri-3d-view-line text-emerald-600 text-sm sm:text-base"></i>
                          </div>
                          <div>
                            <p className="text-xs sm:text-sm text-gray-500">{threeDTranslations.virtualPilgrimage}</p>
                            <p className="text-xs sm:text-sm font-medium text-emerald-600">{threeDTranslations.view360}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-1 text-emerald-600">
                          <span className="text-xs sm:text-sm font-medium">{threeDTranslations.open}</span>
                          <i className="ri-external-link-line text-xs sm:text-sm"></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Features Section */}
          <div className="mt-12 lg:mt-20">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-12 text-center text-white">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 lg:mb-6">
                {threeDTranslations.experienceTitle}
              </h2>
              <p className="text-lg sm:text-xl text-white/90 mb-6 lg:mb-8 max-w-2xl mx-auto leading-relaxed">
                {threeDTranslations.experienceDescription}
              </p>
              
              {/* Features Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8 mt-8 lg:mt-12">
                <div className="text-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <i className="ri-360-view-line text-white text-xl sm:text-2xl"></i>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-2">{threeDTranslations['features_view360_title']}</h3>
                  <p className="text-white/80 text-sm sm:text-base">{threeDTranslations['features_view360_description']}</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <i className="ri-zoom-in-line text-white text-xl sm:text-2xl"></i>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-2">{threeDTranslations['features_zoom_title']}</h3>
                  <p className="text-white/80 text-sm sm:text-base">{threeDTranslations['features_zoom_description']}</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <i className="ri-information-line text-white text-xl sm:text-2xl"></i>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-2">{threeDTranslations['features_info_title']}</h3>
                  <p className="text-white/80 text-sm sm:text-base">{threeDTranslations['features_info_description']}</p>
                </div>
              </div>

              {/* Additional Features */}
              <div className="mt-8 lg:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                <div className="bg-white/10 rounded-xl p-4 lg:p-6">
                  <div className="text-2xl lg:text-3xl font-bold mb-1 lg:mb-2">15+</div>
                  <div className="text-white/80 text-sm lg:text-base">{threeDTranslations['stats_shrines']}</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4 lg:p-6">
                  <div className="text-2xl lg:text-3xl font-bold mb-1 lg:mb-2">360°</div>
                  <div className="text-white/80 text-sm lg:text-base">{threeDTranslations['stats_view']}</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4 lg:p-6">
                  <div className="text-2xl lg:text-3xl font-bold mb-1 lg:mb-2">HD</div>
                  <div className="text-white/80 text-sm lg:text-base">{threeDTranslations['stats_quality']}</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4 lg:p-6">
                  <div className="text-2xl lg:text-3xl font-bold mb-1 lg:mb-2">24/7</div>
                  <div className="text-white/80 text-sm lg:text-base">{threeDTranslations['stats_available']}</div>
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

export default ThreeDPage;