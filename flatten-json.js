// Script to flatten nested JSON structure
const fs = require('fs');
const path = require('path');

// Function to flatten a nested object
function flattenObject(obj, prefix = '', result = {}) {
  for (const key in obj) {
    const newKey = prefix ? `${prefix}_${key}` : key;
    
    if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
      flattenObject(obj[key], newKey, result);
    } else {
      result[newKey] = obj[key];
    }
  }
  
  return result;
}

// Process each locale file
const localesDir = path.join(__dirname, 'locales');
const localeFiles = ['en.json', 'uz.json', 'ru.json', 'tr.json', 'ar.json'];

localeFiles.forEach(file => {
  const filePath = path.join(localesDir, file);
  
  // Read the file
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      console.error(`Error reading ${file}:`, err);
      return;
    }
    
    try {
      // Parse JSON
      const json = JSON.parse(data);
      
      // Flatten the object
      const flattened = flattenObject(json);
      
      // Write the flattened JSON back to the file
      fs.writeFile(
        filePath, 
        JSON.stringify(flattened, null, 2), 
        'utf8', 
        writeErr => {
          if (writeErr) {
            console.error(`Error writing ${file}:`, writeErr);
            return;
          }
          console.log(`Successfully flattened ${file}`);
        }
      );
    } catch (parseErr) {
      console.error(`Error parsing ${file}:`, parseErr);
    }
  });
});

console.log('Processing locale files...');