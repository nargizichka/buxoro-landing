
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage, useTranslation } from '@/lib/i18n';

const languages = [
  { code: 'uz', name: 'O\'zbekcha', flag: '🇺🇿' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' }
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { currentLanguage, setLanguage } = useLanguage();
  const headerTranslations = useTranslation('header');

  const currentLang = languages.find(lang => lang.code === currentLanguage) || languages[0];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 sm:space-x-3 flex-shrink-0">
            {/*<div className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-600 rounded-full flex items-center justify-center">*/}
            {/*  <i className="ri-ancient-pavilion-line text-white text-lg sm:text-xl"></i>*/}
            {/*</div>*/}
            <Image 
              src='/logo2.png'
              alt="Buxoro Ziyoratgohlari Logo" 
              width={48} 
              height={48} 
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain" 
            />
            <div className="hidden xs:block">
              <span className="text-xl sm:text-2xl font-bold text-emerald-900" style={{ fontFamily: "Pacifico, serif" }}>
                {headerTranslations.logo_main}
              </span>
              <p className="text-xs sm:text-sm text-gray-600 -mt-1">{headerTranslations.logo_sub}</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            <Link href="/" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors whitespace-nowrap">
              {headerTranslations.home}
            </Link>
            <Link href="/ziyoratgohlar" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors whitespace-nowrap">
              {headerTranslations.shrines}
            </Link>
            <Link href="/3d" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors whitespace-nowrap">
              {headerTranslations.threeDView}
            </Link>
            {/*<Link href="/interactive" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors whitespace-nowrap">*/}
            {/*  {headerTranslations.interactive}*/}
            {/*</Link>*/}
            <Link href="/about" className="text-gray-700 hover:text-emerald-600 font-medium transition-colors whitespace-nowrap">
              {headerTranslations.about}
            </Link>
          </nav>

          {/* Right Side Controls */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center space-x-1 sm:space-x-2 bg-gray-100 hover:bg-gray-200 px-2 sm:px-3 py-2 rounded-full transition-colors cursor-pointer"
              >
                <span className="text-base sm:text-lg">{currentLang.flag}</span>
                <span className="text-xs sm:text-sm font-medium text-gray-700 hidden sm:block">
                  {currentLang.name}
                </span>
                <i className={`ri-arrow-down-s-line text-gray-500 transition-transform text-sm ${isLangOpen ? 'rotate-180' : ''}`}></i>
              </button>

              {isLangOpen && (
                <div className="absolute top-full right-0 mt-2 bg-white rounded-xl shadow-lg border border-gray-200 py-2 min-w-40 sm:min-w-48 z-10">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setIsLangOpen(false);
                      }}
                      className={`w-full text-left px-3 sm:px-4 py-2 hover:bg-gray-50 flex items-center space-x-2 sm:space-x-3 transition-colors cursor-pointer ${
                        currentLanguage === lang.code ? 'text-emerald-600 bg-emerald-50' : 'text-gray-700'
                      }`}
                    >
                      <span className="text-base sm:text-lg">{lang.flag}</span>
                      <span className="font-medium text-sm sm:text-base">{lang.name}</span>
                      {currentLanguage === lang.code && (
                        <i className="ri-check-line text-emerald-600 ml-auto text-sm"></i>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-gray-700 text-xl`}></i>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4">
            <nav className="flex flex-col space-y-3">
              <Link 
                href="/" 
                className="text-gray-700 hover:text-emerald-600 font-medium transition-colors px-2 py-2 rounded-lg hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                <i className="ri-home-line mr-3"></i>
                {headerTranslations.home}
              </Link>
              <Link 
                href="/ziyoratgohlar" 
                className="text-gray-700 hover:text-emerald-600 font-medium transition-colors px-2 py-2 rounded-lg hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                <i className="ri-ancient-pavilion-line mr-3"></i>
                {headerTranslations.shrines}
              </Link>
              <Link 
                href="/3d" 
                className="text-gray-700 hover:text-emerald-600 font-medium transition-colors px-2 py-2 rounded-lg hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                <i className="ri-3d-view-line mr-3"></i>
                {headerTranslations.threeDView}
              </Link>
              {/*<Link */}
              {/*  href="/interactive" */}
              {/*  className="text-gray-700 hover:text-emerald-600 font-medium transition-colors px-2 py-2 rounded-lg hover:bg-gray-50"*/}
              {/*  onClick={() => setIsMenuOpen(false)}*/}
              {/*>*/}
              {/*  <i className="ri-gamepad-line mr-3"></i>*/}
              {/*  {headerTranslations.interactive}*/}
              {/*</Link>*/}
              <Link 
                href="/about" 
                className="text-gray-700 hover:text-emerald-600 font-medium transition-colors px-2 py-2 rounded-lg hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                <i className="ri-information-line mr-3"></i>
                {headerTranslations.about}
              </Link>
            </nav>
          </div>
        )}
      </div>

      {/* Overlay for closing dropdowns */}
      {(isLangOpen || isMenuOpen) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setIsLangOpen(false);
            setIsMenuOpen(false);
          }}
        />
      )}
    </header>
  );
};

export default Header;
