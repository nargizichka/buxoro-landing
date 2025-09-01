
'use client';

import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/lib/i18n';
import Image from 'next/image';

interface SearchResult {
  id: number;
  name: {
    uz: string;
    ru: string;
    en: string;
    tr: string;
    ar: string;
  };
  type: string;
  location: string;
  buildYear: string;
  image: string;
}

const mockSearchData: SearchResult[] = [
  {
    id: 1,
    name: {
      uz: "Bahouddin Naqshband Maqbarasi",
      ru: "Мавзолей Бахауддина Накшбанда",
      en: "Bahauddin Naqshband Mausoleum",
      tr: "Bahauddin Nakşibend Türbesi",
      ar: "ضريح بهاء الدين نقشبند"
    },
    type: "Sufi maqbarasi",
    location: "Qasri Orifon",
    buildYear: "XIV asr",
    image: "https://readdy.ai/api/search-image?query=Bahauddin%20Naqshband%20mausoleum%20in%20Bukhara%2C%20traditional%20Islamic%20architecture%2C%20blue%20domes%2C%20peaceful%20courtyard&width=80&height=80&seq=search1&orientation=squarish"
  },
  {
    id: 2,
    name: {
      uz: "Chor Bakr Nekropoli",
      ru: "Некрополь Чор Бакр",
      en: "Chor Bakr Necropolis",
      tr: "Çor Bakr Nekropolü",
      ar: "مقبرة جور بكر"
    },
    type: "Nekropol majmuasi",
    location: "Buxoro sharqida",
    buildYear: "XVI asr",
    image: "https://readdy.ai/api/search-image?query=Chor%20Bakr%20necropolis%20ancient%20burial%20complex%20in%20Bukhara%2C%20traditional%20mausoleums%2C%20desert%20landscape&width=80&height=80&seq=search2&orientation=squarish"
  },
  {
    id: 3,
    name: {
      uz: "Ismoil Samani Maqbarasi",
      ru: "Мавзолей Исмаила Самани",
      en: "Ismail Samani Mausoleum",
      tr: "İsmail Samani Türbesi",
      ar: "ضريح إسماعيل الساماني"
    },
    type: "Sulola maqbarasi",
    location: "Buxoro markazi",
    buildYear: "IX-X asr",
    image: "https://readdy.ai/api/search-image?query=Ismail%20Samani%20mausoleum%20ancient%20brick%20architecture%20in%20Bukhara%2C%20geometric%20patterns%2C%20historical%20monument&width=80&height=80&seq=search3&orientation=squarish"
  },
  {
    id: 4,
    name: {
      uz: "Xoja Zayniddin Masjidi",
      ru: "Мечеть Ходжа Зайниддин",
      en: "Khoja Zayniddin Mosque",
      tr: "Hoca Zeynüddin Camii",
      ar: "مسجد خواجه زين الدين"
    },
    type: "Tarixiy masjid",
    location: "Buxoro eski shahri",
    buildYear: "XVI asr",
    image: "https://readdy.ai/api/search-image?query=Historical%20mosque%20with%20minaret%20in%20Bukhara%20old%20city%2C%20Islamic%20architecture%2C%20traditional%20design&width=80&height=80&seq=search4&orientation=squarish"
  },
  {
    id: 5,
    name: {
      uz: "Lyab-i Hauz Majmuasi",
      ru: "Комплекс Ляб-и Хауз",
      en: "Lyab-i Hauz Complex",
      tr: "Leb-i Havuz Kompleksi",
      ar: "مجمع لب حوض"
    },
    type: "Me'moriy majmua",
    location: "Buxoro markazi",
    buildYear: "XVI-XVII asr",
    image: "https://readdy.ai/api/search-image?query=Lyab-i%20Hauz%20complex%20with%20pond%20and%20madrasahs%20in%20Bukhara%20center%2C%20traditional%20architecture%2C%20reflection%20in%20water&width=80&height=80&seq=search5&orientation=squarish"
  },
  {
    id: 6,
    name: {
      uz: "Poi Kolon Majmuasi",
      ru: "Комплекс Пои Калян",
      en: "Poi Kalon Complex",
      tr: "Poy Kelan Kompleksi",
      ar: "مجمع بوي كلان"
    },
    type: "Diniy majmua",
    location: "Buxoro markazi",
    buildYear: "XII-XVI asr",
    image: "https://readdy.ai/api/search-image?query=Poi%20Kalon%20complex%20with%20tall%20minaret%20and%20mosque%20in%20Bukhara%2C%20Islamic%20architecture%20masterpiece&width=80&height=80&seq=search6&orientation=squarish"
  }
];

const SearchComponent = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { currentLanguage } = useLanguage();
  const searchRef = useRef<HTMLDivElement>(null);

  const categories = [
    { id: 'all', name: 'Barchasi', icon: 'ri-grid-line' },
    { id: 'mausoleum', name: 'Maqbara', icon: 'ri-ancient-pavilion-line' },
    { id: 'mosque', name: 'Masjid', icon: 'ri-mosque-line' },
    { id: 'complex', name: 'Majmua', icon: 'ri-building-line' }
  ];

  const filteredResults = mockSearchData.filter(item => {
    const matchesSearch = item.name[currentLanguage as keyof typeof item.name]
      .toLowerCase()
      .includes(searchTerm.toLowerCase()) ||
      item.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'all' ||
      (selectedCategory === 'mausoleum' && item.type.includes('maqbara')) ||
      (selectedCategory === 'mosque' && item.type.includes('masjid')) ||
      (selectedCategory === 'complex' && item.type.includes('majmua'));

    return matchesSearch && matchesCategory;
  });

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setIsOpen(value.length > 0);
  };

  const handleResultClick = (id: number) => {
    window.location.href = `/ziyoratgoh/${id}`;
    setIsOpen(false);
    setSearchTerm('');
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={searchRef} className="relative">
      {/* Search Input */}
      <div className="relative mb-4">
        <input
          type="text"
          placeholder="Ziyoratgohlarni qidirish..."
          value={searchTerm}
          onChange={(e) => handleSearchChange(e.target.value)}
          onFocus={() => setIsOpen(searchTerm.length > 0)}
          className="w-full pl-12 pr-4 py-3 sm:py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white placeholder-white/70 focus:outline-none focus:border-white/40 focus:bg-white/20 transition-all text-sm sm:text-base"
        />
        <i className="ri-search-line absolute left-4 top-1/2 transform -translate-y-1/2 text-white/70 text-lg sm:text-xl"></i>
        
        {searchTerm && (
          <button
            onClick={() => {
              setSearchTerm('');
              setIsOpen(false);
            }}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/70 hover:text-white transition-colors"
          >
            <i className="ri-close-line text-lg"></i>
          </button>
        )}
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2 mb-4">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`flex items-center space-x-2 px-3 py-2 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
              selectedCategory === category.id
                ? 'bg-white text-emerald-600'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            <i className={`${category.icon} text-sm`}></i>
            <span>{category.name}</span>
          </button>
        ))}
      </div>

      {/* Search Results Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-200 max-h-80 overflow-hidden z-50">
          {filteredResults.length > 0 ? (
            <div className="overflow-y-auto max-h-80">
              {filteredResults.map((result, index) => (
                <div
                  key={result.id}
                  className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                    index < filteredResults.length - 1 ? 'border-b border-gray-100' : ''
                  }`}
                  onClick={() => handleResultClick(result.id)}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                      <Image
                        src={result.image}
                        alt={result.name[currentLanguage as keyof typeof result.name]}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-800 truncate">
                        {result.name[currentLanguage as keyof typeof result.name]}
                      </h3>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-xs sm:text-sm text-gray-600 mt-1">
                        <span className="flex items-center">
                          <i className="ri-map-pin-line mr-1 text-xs"></i>
                          {result.location}
                        </span>
                        <span className="flex items-center">
                          <i className="ri-time-line mr-1 text-xs"></i>
                          {result.buildYear}
                        </span>
                      </div>
                      <span className="inline-block bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full text-xs mt-2">
                        {result.type}
                      </span>
                    </div>
                    <i className="ri-arrow-right-line text-gray-400 text-lg flex-shrink-0"></i>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center">
              <i className="ri-search-line text-gray-400 text-3xl mb-3"></i>
              <p className="text-gray-600">Hech narsa topilmadi</p>
              <p className="text-gray-500 text-sm mt-1">Boshqa kalit so&apos;zlar bilan urinib ko&apos;ring</p>
            </div>
          )}
        </div>
      )}

      {/* Loading Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default SearchComponent;
