// This is a simple test script to verify that header translations work correctly
// with the flattened JSON structure

// Import the translations
const uzTranslations = require('./locales/uz.json');
const enTranslations = require('./locales/en.json');

// Test accessing header translations with the flattened structure
console.log('Testing Uzbek header translations:');
console.log('header_home:', uzTranslations.header_home);
console.log('header_shrines:', uzTranslations.header_shrines);
console.log('header_threeDView:', uzTranslations.header_threeDView);
console.log('header_interactive:', uzTranslations.header_interactive);
console.log('header_about:', uzTranslations.header_about);
console.log('header_logo_main:', uzTranslations.header_logo_main);
console.log('header_logo_sub:', uzTranslations.header_logo_sub);

console.log('\nTesting English header translations:');
console.log('header_home:', enTranslations.header_home);
console.log('header_shrines:', enTranslations.header_shrines);
console.log('header_threeDView:', enTranslations.header_threeDView);
console.log('header_interactive:', enTranslations.header_interactive);
console.log('header_about:', enTranslations.header_about);
console.log('header_logo_main:', enTranslations.header_logo_main);
console.log('header_logo_sub:', enTranslations.header_logo_sub);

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

// Test getting all header translations
console.log('\nTesting section-based access (Uzbek):');
const headerTranslations = getKeysWithPrefix(uzTranslations, 'header');
console.log('Header translations:', headerTranslations);

// Simulate how the Header component would use these translations
console.log('\nSimulating Header component usage:');
console.log('headerTranslations.home:', headerTranslations.home);
console.log('headerTranslations.shrines:', headerTranslations.shrines);
console.log('headerTranslations.threeDView:', headerTranslations.threeDView);
console.log('headerTranslations.interactive:', headerTranslations.interactive);
console.log('headerTranslations.about:', headerTranslations.about);
console.log('headerTranslations.logo_main:', headerTranslations.logo_main);
console.log('headerTranslations.logo_sub:', headerTranslations.logo_sub);

console.log('\nAll tests completed.');