'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage, useTranslation } from '@/lib/i18n';
import { fetchShrineById } from '@/lib/api';
import { getImageUrl } from '@/lib/api';
import { Shrine } from '@/lib/api';

// Function to convert any YouTube URL format to embed URL
const getYouTubeEmbedUrl = (url: string): string => {
  if (!url) return '';
  
  // Extract video ID from various YouTube URL formats
  let videoId = '';
  
  // Handle youtu.be format (shortened URL)
  if (url.includes('youtu.be/')) {
    // Extract the ID from youtu.be/VIDEO_ID
    const youtubeIdMatch = url.match(/youtu\.be\/([^?&]+)/);
    if (youtubeIdMatch && youtubeIdMatch[1]) {
      videoId = youtubeIdMatch[1];
    }
  } 
  // Handle standard youtube.com format
  else if (url.includes('youtube.com/')) {
    // Extract the ID from youtube.com/watch?v=VIDEO_ID
    const youtubeIdMatch = url.match(/[?&]v=([^?&]+)/);
    if (youtubeIdMatch && youtubeIdMatch[1]) {
      videoId = youtubeIdMatch[1];
    }
  }
  
  // If we found a video ID, return the embed URL
  if (videoId) {
    return `https://www.youtube.com/embed/${videoId}`;
  }
  
  // Fallback to the original URL if we couldn't parse it
  return url;
};

// Function to convert Google Maps shared URL to embed URL
const getGoogleMapsEmbedUrl = (url: string): string => {
  if (!url) return '';
  
  // Handle maps.app.goo.gl format (shared from Google Maps app)
  if (url.includes('maps.app.goo.gl')) {
    // For shared URLs, we need to convert to an embeddable format
    // Since we can't directly convert shortened URLs without making a request,
    // we'll use a different approach - embed using Google Maps embed URL
    return `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d0!3d0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM40zOSc1MS4wIk4gNjnCsDEzJzMwLjAiRQ!5e0!3m2!1sen!2sus!4v1629789753500!5m2!1sen!2sus&q=${encodeURIComponent(url)}`;
  }
  
  // Handle standard google.com/maps format
  if (url.includes('google.com/maps')) {
    // If it's already a proper maps URL, we can try to convert it to an embed URL
    if (url.includes('maps/place/')) {
      // Extract the place information
      const placeMatch = url.match(/maps\/place\/([^\/]+)\/@([^\/]+)/);
      if (placeMatch && placeMatch[1] && placeMatch[2]) {
        const place = placeMatch[1];
        const coordinates = placeMatch[2];
        return `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d0!3d0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM40zOSc1MS4wIk4gNjnCsDEzJzMwLjAiRQ!5e0!3m2!1sen!2sus!4v1629789753500!5m2!1sen!2sus&q=${encodeURIComponent(place)}@${coordinates}`;
      }
    }
  }
  
  // For any other format or if parsing fails, create a generic embed URL with the original URL as a query parameter
  return `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d0!3d0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM40zOSc1MS4wIk4gNjnCsDEzJzMwLjAiRQ!5e0!3m2!1sen!2sus!4v1629789753500!5m2!1sen!2sus&q=${encodeURIComponent(url)}`;
};

const ZiyoratgohDetail = ({ params }: { params: { id: string } }) => {
  const { currentLanguage } = useLanguage();
  const detailTranslations = useTranslation('ziyoratgohDetail');
  
  const [shrine, setShrine] = useState<Shrine | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showGallery, setShowGallery] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  
  useEffect(() => {
    const loadShrine = async () => {
      try {
        setLoading(true);
        const data = await fetchShrineById(params.id);
        setShrine(data);
        setError(null);
      } catch (err) {
        console.error(`Failed to fetch shrine with ID ${params.id}:`, err);
        setError('Failed to load shrine details. Please try again later.');
      } finally {
        setLoading(false);
        // Set isLoaded after a short delay to allow the image to load
        setTimeout(() => setIsLoaded(true), 100);
      }
    };

    loadShrine().catch(err => {
      console.error('Failed to load shrine:', err);
    });
  }, [params.id]);

  // Handle loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        <Header />
        <div className="pt-24 flex flex-col items-center justify-center min-h-[60vh]">
          <div className="w-16 h-16 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin mb-4"></div>
          <p className="text-gray-600 text-lg">Loading shrine details...</p>
        </div>
        <Footer />
      </div>
    );
  }

  // Handle error state
  if (error || !shrine) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        <Header />
        <div className="pt-24 pb-16 max-w-4xl mx-auto px-4">
          <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center">
            <div className="text-red-600 text-2xl mb-4">
              <i className="ri-error-warning-line mr-2"></i>
              Error
            </div>
            <p className="text-gray-700 text-lg mb-6">{error || 'Shrine not found'}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => window.location.reload()} 
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-colors"
              >
                Try Again
              </button>
              <Link 
                href="/ziyoratgohlar" 
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-lg transition-colors"
              >
                Back to Shrines
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const allImages = [
    getImageUrl(shrine.mainImage),
    ...shrine.additionalImages.map(img => getImageUrl(img))
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      <Header />
      
      {/* Hero Section */}
      <div className="relative pt-24 pb-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/10 to-teal-900/10"></div>
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="mb-8">
            <Link href="/ziyoratgohlar" className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-medium transition-colors group">
              <i className="ri-arrow-left-line mr-2 group-hover:-translate-x-1 transition-transform"></i>
              <span className="text-emerald-600">{detailTranslations.backToShrines}</span>
            </Link>
          </div>

          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              {shrine.name[currentLanguage as keyof typeof shrine.name] || ''}
            </h1>
            
            <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
              {/* Use the first paragraph of the description as a short description */}
              {(shrine.description[currentLanguage as keyof typeof shrine.description] || '')
                .split('</p>')[0]
                .replace(/<\/?[^>]+(>|$)/g, '') // Remove HTML tags
                .trim()
                .substring(0, 200) + ((shrine.description[currentLanguage as keyof typeof shrine.description] || '').length > 200 ? '...' : '')}
            </p>
          </div>
        </div>
      </div>

      {/* Main Image & Interactive Slider */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl mb-8">
          <div className="aspect-[16/10] relative">
            <Image 
              src={allImages[currentImageIndex]}
              alt={shrine.name[currentLanguage as keyof typeof shrine.name] || ''}
              width={1200}
              height={750}
              className={`w-full h-full object-cover object-top transition-all duration-1000 ${isLoaded ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`}
            />
            
            {/* Image Navigation */}
            {allImages.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 w-14 h-14 bg-black/30 hover:bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-xl transition-all cursor-pointer"
                >
                  <i className="ri-arrow-left-line"></i>
                </button>

                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 w-14 h-14 bg-black/30 hover:bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-xl transition-all cursor-pointer"
                >
                  <i className="ri-arrow-right-line"></i>
                </button>

                {/* Image Indicators */}
                <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {allImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                        index === currentImageIndex 
                          ? 'bg-white w-8' 
                          : 'bg-white/60 hover:bg-white/80'
                      }`}
                    ></button>
                  ))}
                </div>
              </>
            )}

            {/* Action Buttons Overlay */}
            <div className="absolute top-6 right-6 flex space-x-3">
              <button
                onClick={() => setShowGallery(true)}
                className="w-12 h-12 bg-black/30 hover:bg-emerald-600/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors cursor-pointer"
                title={detailTranslations.buttons_viewGallery}
              >
                <i className="ri-gallery-line text-lg"></i>
              </button>

              {shrine.threeD && (
                <button
                  onClick={() => window.open(shrine.threeD, '_blank')}
                  className="w-12 h-12 bg-black/30 hover:bg-blue-600/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors cursor-pointer"
                  title={detailTranslations.buttons_view3D}
                >
                  <span className="font-bold">3D</span>
                </button>
              )}

              {shrine.youtubeLink && (
                <button
                  onClick={() => window.open(shrine.youtubeLink, '_blank')}
                  className="w-12 h-12 bg-black/30 hover:bg-red-600/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors cursor-pointer"
                  title={detailTranslations.buttons_watchVideo}
                >
                  <i className="ri-play-circle-line text-lg"></i>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {shrine.youtubeLink && (
            <button
              onClick={() => window.open(shrine.youtubeLink, '_blank')}
              className="flex items-center justify-center space-x-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-6 py-4 rounded-2xl font-semibold transition-all transform hover:scale-105 cursor-pointer"
            >
              <i className="ri-youtube-line text-xl"></i>
              <span className="text-white">{detailTranslations.buttons_videoWatch}</span>
            </button>
          )}

          {shrine.threeD && (
            <button
              onClick={() => window.open(shrine.threeD, '_blank')}
              className="flex items-center justify-center space-x-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-4 rounded-2xl font-semibold transition-all transform hover:scale-105 cursor-pointer"
            >
              <span className="font-bold text-xl">3D</span>
              <span className="text-white">{detailTranslations.buttons_virtual3DTour}</span>
            </button>
          )}

          {shrine.location && (
            <button
              onClick={() => window.open(shrine.location, '_blank')}
              className="flex items-center justify-center space-x-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-6 py-4 rounded-2xl font-semibold transition-all transform hover:scale-105 cursor-pointer group"
            >
              <div className="relative">
                <i className="ri-map-pin-line text-xl group-hover:opacity-0 transition-opacity"></i>
                <i className="ri-map-pin-fill text-xl absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity"></i>
              </div>
              <span className="text-white">{detailTranslations.location}</span>
            </button>
          )}

          <button
            onClick={() => setShowGallery(true)}
            className="flex items-center justify-center space-x-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-6 py-4 rounded-2xl font-semibold transition-all transform hover:scale-105 cursor-pointer"
          >
            <i className="ri-gallery-line text-xl"></i>
            <span className="text-white">{detailTranslations.buttons_imageGallery}</span>
          </button>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-5xl mx-auto px-6 mb-16">
        <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-xl p-8 md:p-12">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
              <span className="text-gray-900">{detailTranslations.detailedInfo}</span>
            </h2>
            
            <div 
              className="text-gray-700 leading-relaxed text-lg space-y-6"
              dangerouslySetInnerHTML={{ 
                __html: shrine.description[currentLanguage as keyof typeof shrine.description] || '' 
              }}
            />
            
            {/* Location Section */}
            {shrine.location && (
              <div className="mt-12 pt-8 border-t border-gray-200">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 flex items-center">
                      <i className="ri-map-pin-fill text-amber-500 mr-3 text-2xl"></i>
                      {detailTranslations.location}
                    </h3>
                    <p className="text-gray-600 text-lg">
                      {detailTranslations.ziyoratgohDetail_locationDescription || "Visit this sacred place in person"}
                    </p>
                  </div>
                  <a 
                    href={shrine.location} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-xl font-semibold transition-all transform hover:scale-105 cursor-pointer group"
                  >
                    <i className="ri-map-2-line text-xl group-hover:hidden"></i>
                    <i className="ri-map-2-fill text-xl hidden group-hover:block"></i>
                    <span>Google Maps</span>
                    <i className="ri-external-link-line"></i>
                  </a>
                </div>
                
                <div className="mt-6 rounded-xl overflow-hidden border-4 border-white shadow-lg hover:shadow-xl transition-shadow">
                  <div className="relative pb-[56.25%] h-0">
                    <iframe 
                      src={getGoogleMapsEmbedUrl(shrine.location)} 
                      className="absolute top-0 left-0 w-full h-full border-0"
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                </div>
              </div>
            )}
            
            {/* YouTube Section */}
            {shrine.youtubeLink && (
              <div className="mt-12 pt-8 border-t border-gray-200">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 flex items-center">
                      <i className="ri-youtube-fill text-red-500 mr-3 text-2xl"></i>
                      {detailTranslations.buttons_videoWatch || "Video"}
                    </h3>
                  </div>
                </div>
                
                <div className="mt-6 rounded-xl overflow-hidden border-4 border-white shadow-lg hover:shadow-xl transition-shadow">
                  <div className="relative pb-[56.25%] h-0">
                    <iframe 
                      src={getYouTubeEmbedUrl(shrine.youtubeLink)} 
                      className="absolute top-0 left-0 w-full h-full border-0"
                      allowFullScreen
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    ></iframe>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Gallery Modal */}
      {showGallery && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center">
          <div className="relative w-full h-full flex items-center justify-center">
            <button
              onClick={() => setShowGallery(false)}
              className="absolute top-6 right-6 w-14 h-14 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-xl transition-all z-10 cursor-pointer"
            >
              <i className="ri-close-line"></i>
            </button>

            <button
              onClick={prevImage}
              className="absolute left-6 top-1/2 transform -translate-y-1/2 w-14 h-14 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-xl transition-all cursor-pointer"
            >
              <i className="ri-arrow-left-line"></i>
            </button>

            <button
              onClick={nextImage}
              className="absolute right-6 top-1/2 transform -translate-y-1/2 w-14 h-14 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-xl transition-all cursor-pointer"
            >
              <i className="ri-arrow-right-line"></i>
            </button>

            <div className="max-w-6xl max-h-[90vh] mx-4">
              <Image
                src={allImages[currentImageIndex]}
                alt={`${detailTranslations.gallery} ${currentImageIndex + 1}`}
                width={1920}
                height={1080}
                className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
              />
            </div>

            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
              {allImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-4 h-4 rounded-full transition-all cursor-pointer ${
                    index === currentImageIndex 
                      ? 'bg-white w-12' 
                      : 'bg-white/50 hover:bg-white/80'
                  }`}
                ></button>
              ))}
            </div>

            <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-center">
              <p className="text-white/80 text-lg">
                <span className="text-white">{detailTranslations.gallery}</span> - {currentImageIndex + 1} / {allImages.length}
              </p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default ZiyoratgohDetail;