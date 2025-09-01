// This is a simple test script to verify that translations work correctly
// with the flattened JSON structure

// Import the translations
const uzTranslations = require('./locales/uz.json');
const enTranslations = require('./locales/en.json');

// Test accessing translations with the flattened structure
console.log('Testing Uzbek translations:');
console.log('header_home:', uzTranslations.header_home);
console.log('aboutPage_pageTitle:', uzTranslations.aboutPage_pageTitle);
console.log('threeDPage_features_view360_title:', uzTranslations.threeDPage_features_view360_title);

console.log('\nTesting English translations:');
console.log('header_home:', enTranslations.header_home);
console.log('aboutPage_pageTitle:', enTranslations.aboutPage_pageTitle);
console.log('threeDPage_features_view360_title:', enTranslations.threeDPage_features_view360_title);

// Test the getKeysWithPrefix function (similar to what's in i18n.ts)
const getKeysWithPrefix = (obj, prefix) => {
  const result = {};
  
  for (const key in obj) {
    if (key.startsWith(prefix + '_')) {
      const newKey = key.substring(prefix.length + 1);
      result[newKey] = obj[key];
    }
  }
  
  return result;
};

// Test getting all translations for a section
console.log('\nTesting section-based access (Uzbek):');
const headerTranslations = getKeysWithPrefix(uzTranslations, 'header');
console.log('Header translations:', headerTranslations);

// Test dot notation conversion
const dotToUnderscore = (key) => key.replace(/\./g, '_');
console.log('\nTesting dot notation conversion:');
console.log('header.home ->', dotToUnderscore('header.home'), '=', uzTranslations[dotToUnderscore('header.home')]);
console.log('threeDPage.features.view360.title ->', dotToUnderscore('threeDPage.features.view360.title'), '=', 
  uzTranslations[dotToUnderscore('threeDPage.features.view360.title')]);

console.log('\nAll tests completed.');