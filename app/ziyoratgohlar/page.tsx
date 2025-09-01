'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage, useTranslation } from '@/lib/i18n';
import { getImageUrl } from '@/lib/api';
import { useShrines } from '@/lib/hooks';

const ZiyoratgohlarPage = () => {
  const { currentLanguage } = useLanguage();
  const ziyoratgohlarTranslations = useTranslation('ziyoratgohlar');
  const { shrines, loading, error } = useShrines();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-emerald-900 to-gray-900">
      <Header />

      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-12 lg:mb-16 relative">
            <div className="absolute inset-0 -z-10 opacity-10">
              <div className="h-full w-full bg-[url('/images/pattern-islamic.png')] bg-repeat opacity-20"></div>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 lg:mb-6 tracking-tight">
              {ziyoratgohlarTranslations.pageTitle}
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-4">
              {ziyoratgohlarTranslations.pageDescription}
            </p>
            
            {/* Statistics Bar */}
            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                <div className="text-2xl lg:text-3xl font-bold text-white mb-1">15+</div>
                <div className="text-gray-300 text-sm">{ziyoratgohlarTranslations.stats_shrines}</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                <div className="text-2xl lg:text-3xl font-bold text-white mb-1">2500+</div>
                <div className="text-gray-300 text-sm">{ziyoratgohlarTranslations.stats_history}</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                <div className="text-2xl lg:text-3xl font-bold text-white mb-1">5</div>
                <div className="text-gray-300 text-sm">{ziyoratgohlarTranslations.stats_languages}</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center">
                <div className="text-2xl lg:text-3xl font-bold text-white mb-1">24/7</div>
                <div className="text-gray-300 text-sm">{ziyoratgohlarTranslations.stats_virtual}</div>
              </div>
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-16 h-16 border-4 border-emerald-400 border-t-emerald-600 rounded-full animate-spin mb-4"></div>
              <p className="text-gray-300 text-lg">Loading shrines...</p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="bg-red-900/20 border border-red-800 backdrop-blur-sm rounded-xl p-6 text-center mb-8">
              <div className="text-red-400 text-xl mb-2">
                <i className="ri-error-warning-line mr-2"></i>
                Error
              </div>
              <p className="text-gray-300">{error}</p>
              <button 
                onClick={() => window.location.reload()} 
                className="mt-4 bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Ziyoratgohlar Grid */}
          {!loading && !error && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
              {shrines.map((ziyoratgoh) => (
                <div key={ziyoratgoh._id} className="group">
                  <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg hover:shadow-emerald-900/30 transition-all duration-300 border border-gray-700/50">
                    <div className="relative h-56 sm:h-64 overflow-hidden">
                      <Image 
                        src={getImageUrl(ziyoratgoh.mainImage)}
                        alt={ziyoratgoh.name[currentLanguage as keyof typeof ziyoratgoh.name] || ''}
                        width={400}
                        height={300}
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                      <div className="absolute inset-0 bg-emerald-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      
                      {/* Decorative Element */}
                      <div className="absolute top-0 left-0 w-16 h-16 bg-gradient-to-br from-emerald-500/20 to-transparent"></div>
                      <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-emerald-500/20 to-transparent"></div>
                      
                      {/* Action Buttons */}
                      <div className="absolute top-3 sm:top-4 right-3 sm:right-4 flex space-x-2">
                        {ziyoratgoh.youtubeLink && (
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              window.open(ziyoratgoh.youtubeLink, '_blank');
                            }}
                            className="w-8 h-8 sm:w-10 sm:h-10 bg-black/30 hover:bg-red-700/80 backdrop-blur-sm rounded-full flex items-center justify-center transition-colors cursor-pointer border border-white/10"
                            title={ziyoratgohlarTranslations.buttons_watchVideo}
                          >
                            <i className="ri-play-circle-line text-white text-sm sm:text-lg"></i>
                          </button>
                        )}
                      </div>

                      {/* Title */}
                      <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
                        <div className="flex items-center space-x-2 mb-1 opacity-80">
                          <div className="w-1 h-4 bg-emerald-400"></div>
                          <span className="text-xs text-emerald-300 uppercase tracking-wider font-medium">Ziyoratgoh</span>
                        </div>
                        <h3 className="text-white text-lg sm:text-xl font-bold line-clamp-2 tracking-tight">
                          {ziyoratgoh.name[currentLanguage as keyof typeof ziyoratgoh.name] || ''}
                        </h3>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-4 sm:p-6">
                      <p className="text-gray-300 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base line-clamp-3">
                        {(ziyoratgoh.description[currentLanguage as keyof typeof ziyoratgoh.description] || '')
                          .replace(/<\/?[^>]+(>|$)/g, '') // Remove HTML tags
                        }
                      </p>

                      <div className="flex justify-between items-center">
                        <Link 
                          href={`/ziyoratgoh/${ziyoratgoh._id}`} 
                          className="inline-flex items-center text-emerald-400 hover:text-emerald-300 font-semibold group/link text-sm sm:text-base"
                        >
                          <span>{ziyoratgohlarTranslations.buttons_readMore}</span>
                          <i className="ri-arrow-right-line ml-2 group-hover/link:translate-x-1 transition-transform"></i>
                        </Link>
                        
                        <div className="text-xs text-gray-400 flex items-center">
                          <i className="ri-map-pin-line mr-1"></i>
                          <span>Buxoro</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* CTA Section */}
          {!loading && !error && shrines.length > 0 && (
            <div className="text-center mt-12 lg:mt-16">
              <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-12 text-white">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 lg:mb-6">
                  {ziyoratgohlarTranslations.cta_title}
                </h2>
                <p className="text-lg sm:text-xl text-white/90 mb-6 lg:mb-8 max-w-2xl mx-auto leading-relaxed">
                  {ziyoratgohlarTranslations.cta_description}
                </p>
                
                {/* Features Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8 mb-8 lg:mb-10">
                  <div className="text-center">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                      <i className="ri-360-view-line text-white text-xl sm:text-2xl"></i>
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-2">{ziyoratgohlarTranslations.cta_features_panorama_title}</h3>
                    <p className="text-white/80 text-sm sm:text-base">{ziyoratgohlarTranslations.cta_features_panorama_description}</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                      <i className="ri-focus-3-line text-white text-xl sm:text-2xl"></i>
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-2">{ziyoratgohlarTranslations.cta_features_interactive_title}</h3>
                    <p className="text-white/80 text-sm sm:text-base">{ziyoratgohlarTranslations.cta_features_interactive_description}</p>
                  </div>
                  <div className="text-center sm:col-span-1 col-span-1">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                      <i className="ri-book-open-line text-white text-xl sm:text-2xl"></i>
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold mb-2">{ziyoratgohlarTranslations.cta_features_information_title}</h3>
                    <p className="text-white/80 text-sm sm:text-base">{ziyoratgohlarTranslations.cta_features_information_description}</p>
                  </div>
                </div>
                
                <Link 
                  href="/3d" 
                  className="inline-block bg-white text-emerald-600 hover:bg-gray-100 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg transition-colors whitespace-nowrap"
                >
                  {ziyoratgohlarTranslations.cta_button}
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ZiyoratgohlarPage;