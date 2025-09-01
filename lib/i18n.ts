'use client';

import { create } from 'zustand';
import uzTranslations from '../locales/uz.json';
import ruTranslations from '../locales/ru.json';
import enTranslations from '../locales/en.json';
import trTranslations from '../locales/tr.json';
import arTranslations from '../locales/ar.json';

export interface Language {
  code: string;
  name: string;
  flag: string;
}

export const languages: Language[] = [
  { code: 'uz', name: 'O\'zbek', flag: '🇺🇿' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
];

interface LanguageStore {
  currentLanguage: string;
  setLanguage: (lang: string) => void;
}

export const useLanguage = create<LanguageStore>((set) => ({
  currentLanguage: 'uz',
  setLanguage: (lang) => set({ currentLanguage: lang }),
}));

export const translations = {
  uz: uzTranslations,
  ru: ruTranslations,
  en: enTranslations,
  tr: trTranslations,
  ar: arTranslations
} as const;

export type TranslationKey = keyof typeof uzTranslations;

// Helper function to get all keys that start with a specific prefix
const getKeysWithPrefix = (obj: Record<string, any>, prefix: string): Record<string, any> => {
  const result: Record<string, any> = {};
  
  for (const key in obj) {
    if (key.startsWith(prefix + '_')) {
      const newKey = key.substring(prefix.length + 1);
      result[newKey] = obj[key];
    }
  }
  
  return result;
};

export const useTranslation = (section?: string) => {
  const currentLanguage = useLanguage(state => state.currentLanguage);
  
  const t = (key: string) => {
    // For backward compatibility, convert dot notation to underscore
    const flatKey = key.replace(/\./g, '_');
    const value = translations[currentLanguage as keyof typeof translations][flatKey as keyof typeof uzTranslations];
    return value || key;
  };

  if (section) {
    // Return all translations for a specific section (e.g., 'header', 'footer')
    return getKeysWithPrefix(translations[currentLanguage as keyof typeof translations], section);
  }

  return { t };
};