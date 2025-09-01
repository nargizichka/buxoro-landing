
'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSlider from '@/components/HeroSlider';
import Link from 'next/link';
import { useTranslation } from '@/lib/i18n';
import Image from 'next/image';

export default function Home() {
  const homeTranslations = useTranslation('home');
  
  return (
    <div className="min-h-screen">
      <Header />

      <HeroSlider />

      {/* Main Features Section */}
      <section className="py-16 lg:py-20 bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-emerald-900 mb-4 lg:mb-6">
              {homeTranslations.mainFeatures_title}
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
              {homeTranslations.mainFeatures_description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* 3D Virtual Tour Card */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 sm:h-56 lg:h-64 bg-gradient-to-br from-emerald-400 to-teal-500 relative">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-bold text-white text-4xl sm:text-5xl lg:text-6xl">3D</span>
                </div>
              </div>
              <div className="p-6 lg:p-8">
                <h3 className="text-xl lg:text-2xl font-bold text-emerald-900 mb-3 lg:mb-4">{homeTranslations.mainFeatures_virtualTour_title}</h3>
                <p className="text-gray-600 mb-4 lg:mb-6 leading-relaxed text-sm lg:text-base">
                  {homeTranslations.mainFeatures_virtualTour_description}
                </p>
                <Link href="/3d" className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-semibold text-sm lg:text-base">
                  {homeTranslations.mainFeatures_virtualTour_readMore} <i className="ri-arrow-right-line ml-2"></i>
                </Link>
              </div>
            </div>

            {/* Ziyoratgohlar Card */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 sm:h-56 lg:h-64 bg-gradient-to-br from-blue-400 to-indigo-500 relative">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <i className="ri-ancient-pavilion-line text-white text-4xl sm:text-5xl lg:text-6xl"></i>
                </div>
              </div>
              <div className="p-6 lg:p-8">
                <h3 className="text-xl lg:text-2xl font-bold text-emerald-900 mb-3 lg:mb-4">{homeTranslations.mainFeatures_shrines_title}</h3>
                <p className="text-gray-600 mb-4 lg:mb-6 leading-relaxed text-sm lg:text-base">
                  {homeTranslations.mainFeatures_shrines_description}
                </p>
                <Link href="/ziyoratgohlar" className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-semibold text-sm lg:text-base">
                  {homeTranslations.mainFeatures_shrines_readMore} <i className="ri-arrow-right-line ml-2"></i>
                </Link>
              </div>
            </div>

            {/* About Card */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 sm:h-56 lg:h-64 bg-gradient-to-br from-purple-400 to-pink-500 relative">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <i className="ri-history-line text-white text-4xl sm:text-5xl lg:text-6xl"></i>
                </div>
              </div>
              <div className="p-6 lg:p-8">
                <h3 className="text-xl lg:text-2xl font-bold text-emerald-900 mb-3 lg:mb-4">{homeTranslations.mainFeatures_about_title}</h3>
                <p className="text-gray-600 mb-4 lg:mb-6 leading-relaxed text-sm lg:text-base">
                  {homeTranslations.mainFeatures_about_description}
                </p>
                <Link href="/about" className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-semibold text-sm lg:text-base">
                  {homeTranslations.mainFeatures_about_readMore} <i className="ri-arrow-right-line ml-2"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Digital Experience Section */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-emerald-900 mb-4 lg:mb-6">
                {homeTranslations.digitalExperience_title}
              </h2>
              <p className="text-lg sm:text-xl text-gray-600 mb-6 lg:mb-8 leading-relaxed">
                {homeTranslations.digitalExperience_description}
              </p>
              <div className="space-y-3 lg:space-y-4">
                <div className="flex items-center space-x-3 lg:space-x-4">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="ri-check-line text-emerald-600 text-lg lg:text-xl"></i>
                  </div>
                  <span className="text-base lg:text-lg text-gray-700">{homeTranslations.digitalExperience_features_languages}</span>
                </div>
                <div className="flex items-center space-x-3 lg:space-x-4">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="ri-check-line text-emerald-600 text-lg lg:text-xl"></i>
                  </div>
                  <span className="text-base lg:text-lg text-gray-700">{homeTranslations.digitalExperience_features_view}</span>
                </div>
                <div className="flex items-center space-x-3 lg:space-x-4">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="ri-check-line text-emerald-600 text-lg lg:text-xl"></i>
                  </div>
                  <span className="text-base lg:text-lg text-gray-700">{homeTranslations.digitalExperience_features_history}</span>
                </div>
                <div className="flex items-center space-x-3 lg:space-x-4">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <i className="ri-check-line text-emerald-600 text-lg lg:text-xl"></i>
                  </div>
                  <span className="text-base lg:text-lg text-gray-700">{homeTranslations.digitalExperience_features_quizzes}</span>
                </div>
              </div>
            </div>
            <div className="relative order-1 lg:order-2">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <Image 
                  src="https://readdy.ai/api/search-image?query=Modern%20digital%20technology%20showcasing%20Islamic%20architecture%2C%20virtual%20reality%20experience%2C%203D%20visualization%20of%20ancient%20mosque%2C%20futuristic%20interface%2C%20cultural%20preservation%20through%20technology&width=600&height=600&seq=tech1&orientation=squarish"
                  alt={homeTranslations.digitalExperience_imageAlt}
                  width={600}
                  height={600}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 lg:-bottom-6 lg:-right-6 w-16 h-16 lg:w-24 lg:h-24 bg-emerald-600 rounded-full flex items-center justify-center">
                <i className="ri-play-line text-white text-xl lg:text-3xl"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Section */}
      {/*<section className="py-16 lg:py-20 bg-gray-50">*/}
      {/*  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">*/}
      {/*    <div className="text-center mb-12 lg:mb-16">*/}
      {/*      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-emerald-900 mb-4 lg:mb-6">*/}
      {/*        Interaktiv Imkoniyatlar*/}
      {/*      </h2>*/}
      {/*      <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">*/}
      {/*        Qidiruv, virtual yo'naltiruvchi va bilim sinovi orqali chuqur o'rganish. */}
      {/*        Real vaqtda ziyorat qiling va bilimlaringizni sinab ko'ring!*/}
      {/*      </p>*/}
      {/*    </div>*/}

      {/*    /!* Interactive Preview *!/*/}
      {/*    /!*<div className="bg-white rounded-2xl lg:rounded-3xl shadow-xl overflow-hidden mb-12 lg:mb-16">*!/*/}
      {/*    /!*  <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">*!/*/}
      {/*    /!*    <div className="p-6 lg:p-12">*!/*/}
      {/*    /!*      <h3 className="text-2xl lg:text-3xl font-bold text-emerald-900 mb-4 lg:mb-6">*!/*/}
      {/*    /!*        Interaktiv O'rganish Platformasi*!/*/}
      {/*    /!*      </h3>*!/*/}
      {/*    /!*      <p className="text-gray-600 mb-6 lg:mb-8 leading-relaxed">*!/*/}
      {/*    /!*        Buxoro ziyoratgohlarini o'rganishning eng zamonaviy usuli. *!/*/}
      {/*    /!*        Qidiruv, virtual yo'naltiruvchi va bilim sinovi bir joyda.*!/*/}
      {/*    /!*      </p>*!/*/}
      {/*    /!*      *!/*/}
      {/*    /!*      <div className="space-y-4 mb-6 lg:mb-8">*!/*/}
      {/*    /!*        <div className="flex items-center space-x-3">*!/*/}
      {/*    /!*          <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center">*!/*/}
      {/*    /!*            <i className="ri-search-line text-emerald-600 text-sm"></i>*!/*/}
      {/*    /!*          </div>*!/*/}
      {/*    /!*          <span className="text-gray-700">Tezkor qidiruv va filtrlash</span>*!/*/}
      {/*    /!*        </div>*!/*/}
      {/*    /!*        <div className="flex items-center space-x-3">*!/*/}
      {/*    /!*          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">*!/*/}
      {/*    /!*            <i className="ri-route-line text-blue-600 text-sm"></i>*!/*/}
      {/*    /!*          </div>*!/*/}
      {/*    /!*          <span className="text-gray-700">3 ta tematik virtual yo'nalish</span>*!/*/}
      {/*    /!*        </div>*!/*/}
      {/*    /!*        <div className="flex items-center space-x-3">*!/*/}
      {/*    /!*          <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">*!/*/}
      {/*    /!*            <i className="ri-brain-line text-purple-600 text-sm"></i>*!/*/}
      {/*    /!*          </div>*!/*/}
      {/*    /!*          <span className="text-gray-700">25+ interaktiv savol</span>*!/*/}
      {/*    /!*        </div>*!/*/}
      {/*    /!*        <div className="flex items-center space-x-3">*!/*/}
      {/*    /!*          <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">*!/*/}
      {/*    /!*            <i className="ri-trophy-line text-orange-600 text-sm"></i>*!/*/}
      {/*    /!*          </div>*!/*/}
      {/*    /!*          <span className="text-gray-700">Yutuqlar va progress tracking</span>*!/*/}
      {/*    /!*        </div>*!/*/}
      {/*    /!*      </div>*!/*/}

      {/*    /!*      <Link *!/*/}
      {/*    /!*        href="/interactive" *!/*/}
      {/*    /!*        className="inline-flex items-center bg-emerald-600 hover:bg-emerald-700 text-white px-6 lg:px-8 py-3 lg:py-4 rounded-full font-semibold text-base lg:text-lg transition-colors whitespace-nowrap"*!/*/}
      {/*    /!*      >*!/*/}
      {/*    /!*        <i className="ri-gamepad-line mr-2"></i>*!/*/}
      {/*    /!*        Interaktiv Sahifani Ochish*!/*/}
      {/*    /!*      </Link>*!/*/}
      {/*    /!*    </div>*!/*/}
      {/*    /!*    *!/*/}
      {/*    /!*    <div className="relative bg-gradient-to-br from-emerald-500 to-teal-600 p-6 lg:p-12">*!/*/}
      {/*    /!*      <div className="absolute inset-0 bg-black/10"></div>*!/*/}
      {/*    /!*      <div className="relative">*!/*/}
      {/*    /!*        <div className="text-center text-white mb-6">*!/*/}
      {/*    /!*          <h4 className="text-xl font-bold mb-2">Live Statistika</h4>*!/*/}
      {/*    /!*          <p className="text-white/90 text-sm">Hozirgi foydalanuvchi faolligi</p>*!/*/}
      {/*    /!*        </div>*!/*/}
      {/*    /!*        *!/*/}
      {/*    /!*        <div className="grid grid-cols-2 gap-4">*!/*/}
      {/*    /!*          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">*!/*/}
      {/*    /!*            <div className="text-2xl font-bold text-white">156</div>*!/*/}
      {/*    /!*            <p className="text-white/90 text-sm">Qidirishlar/kun</p>*!/*/}
      {/*    /!*          </div>*!/*/}
      {/*    /!*          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">*!/*/}
      {/*    /!*            <div className="text-2xl font-bold text-white">89</div>*!/*/}
      {/*    /!*            <p className="text-white/90 text-sm">Quiz o'tkazimlari</p>*!/*/}
      {/*    /!*          </div>*!/*/}
      {/*    /!*          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">*!/*/}
      {/*    /!*            <div className="text-2xl font-bold text-white">45</div>*!/*/}
      {/*    /!*            <p className="text-white/90 text-sm">Virtual sayohatlar</p>*!/*/}
      {/*    /!*          </div>*!/*/}
      {/*    /!*          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 text-center">*!/*/}
      {/*    /!*            <div className="text-2xl font-bold text-white">92%</div>*!/*/}
      {/*    /!*            <p className="text-white/90 text-sm">Foydalanuvchi mamnuniyati</p>*!/*/}
      {/*    /!*          </div>*!/*/}
      {/*    /!*        </div>*!/*/}
      {/*    /!*      </div>*!/*/}
      {/*    /!*    </div>*!/*/}
      {/*    /!*  </div>*!/*/}
      {/*    /!*</div>*!/*/}

      {/*    /!* Features Grid *!/*/}
      {/*    /!*<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-12 lg:mb-16">*!/*/}
      {/*    /!*  <div className="bg-white rounded-xl lg:rounded-2xl shadow-lg p-4 lg:p-6 text-center hover:shadow-xl transition-shadow">*!/*/}
      {/*    /!*    <div className="w-12 h-12 lg:w-16 lg:h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3 lg:mb-4">*!/*/}
      {/*    /!*      <i className="ri-search-2-line text-emerald-600 text-xl lg:text-2xl"></i>*!/*/}
      {/*    /!*    </div>*!/*/}
      {/*    /!*    <h3 className="text-lg lg:text-xl font-semibold text-gray-800 mb-2">Aqlli Qidiruv</h3>*!/*/}
      {/*    /!*    <p className="text-gray-600 text-xs lg:text-sm">Real-time natijalar va kategoriya filtrlari</p>*!/*/}
      {/*    /!*  </div>*!/*/}

      {/*    /!*  <div className="bg-white rounded-xl lg:rounded-2xl shadow-lg p-4 lg:p-6 text-center hover:shadow-xl transition-shadow">*!/*/}
      {/*    /!*    <div className="w-12 h-12 lg:w-16 lg:h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 lg:mb-4">*!/*/}
      {/*    /!*      <i className="ri-route-line text-blue-600 text-xl lg:text-2xl"></i>*!/*/}
      {/*    /!*    </div>*!/*/}
      {/*    /!*    <h3 className="text-lg lg:text-xl font-semibold text-gray-800 mb-2">Virtual Yo'naltiruvchi</h3>*!/*/}
      {/*    /!*    <p className="text-gray-600 text-xs lg:text-sm">Sufi, me'moriy va nekropol sayohatlari</p>*!/*/}
      {/*    /!*  </div>*!/*/}

      {/*    /!*  <div className="bg-white rounded-xl lg:rounded-2xl shadow-lg p-4 lg:p-6 text-center hover:shadow-xl transition-shadow">*!/*/}
      {/*    /!*    <div className="w-12 h-12 lg:w-16 lg:h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3 lg:mb-4">*!/*/}
      {/*    /!*      <i className="ri-brain-line text-purple-600 text-xl lg:text-2xl"></i>*!/*/}
      {/*    /!*    </div>*!/*/}
      {/*    /!*    <h3 className="text-lg lg:text-xl font-semibold text-gray-800 mb-2">Bilim Sinovi</h3>*!/*/}
      {/*    /!*    <p className="text-gray-600 text-xs lg:text-sm">Taymer bilan savol-javob va natija tahlili</p>*!/*/}
      {/*    /!*  </div>*!/*/}

      {/*    /!*  <div className="bg-white rounded-xl lg:rounded-2xl shadow-lg p-4 lg:p-6 text-center hover:shadow-xl transition-shadow">*!/*/}
      {/*    /!*    <div className="w-12 h-12 lg:w-16 lg:h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3 lg:mb-4">*!/*/}
      {/*    /!*      <i className="ri-award-line text-orange-600 text-xl lg:text-2xl"></i>*!/*/}
      {/*    /!*    </div>*!/*/}
      {/*    /!*    <h3 className="text-lg lg:text-xl font-semibold text-gray-800 mb-2">Yutuqlar Tizimi</h3>*!/*/}
      {/*    /!*    <p className="text-gray-600 text-xs lg:text-sm">O'rganish jarayonini kuzatish va mukofotlar</p>*!/*/}
      {/*    /!*  </div>*!/*/}
      {/*    /!*</div>*!/*/}

      {/*    /!*<div className="text-center">*!/*/}
      {/*    /!*  <Link *!/*/}
      {/*    /!*    href="/interactive" *!/*/}
      {/*    /!*    className="inline-flex items-center bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-8 lg:px-10 py-4 lg:py-5 rounded-full font-bold text-lg lg:text-xl transition-all shadow-lg hover:shadow-xl transform hover:scale-105"*!/*/}
      {/*    /!*  >*!/*/}
      {/*    /!*    <i className="ri-gamepad-line mr-3 text-xl"></i>*!/*/}
      {/*    /!*    Interaktiv Tajribani Boshlash*!/*/}
      {/*    /!*    <i className="ri-arrow-right-line ml-3 text-xl"></i>*!/*/}
      {/*    /!*  </Link>*!/*/}
      {/*    /!*</div>*!/*/}
      {/*  </div>*/}
      {/*</section>*/}

      {/* Call to Action Section */}
      <section className="py-16 lg:py-20 bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 lg:mb-6">
            {homeTranslations.callToAction_title}
          </h2>
          <p className="text-lg sm:text-xl text-white/90 mb-6 lg:mb-8 max-w-2xl mx-auto leading-relaxed">
            {homeTranslations.callToAction_description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/3d" 
              className="bg-white text-emerald-600 hover:bg-gray-100 px-6 lg:px-8 py-3 lg:py-4 rounded-full font-semibold text-base lg:text-lg transition-colors whitespace-nowrap"
            >
              {homeTranslations.callToAction_virtualTourBtn}
            </Link>
            <Link 
              href="/ziyoratgohlar" 
              className="border-2 border-white text-white hover:bg-white hover:text-emerald-600 px-6 lg:px-8 py-3 lg:py-4 rounded-full font-semibold text-base lg:text-lg transition-colors whitespace-nowrap"
            >
              {homeTranslations.callToAction_allShrinesBtn}
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
