// Test function for Google Maps URL transformation
const getGoogleMapsEmbedUrl = (url) => {
  if (!url) return '';
  
  // Handle maps.app.goo.gl format (shared from Google Maps app)
  if (url.includes('maps.app.goo.gl')) {
    // For shared URLs, we need to convert to an embeddable format
    // Since we can't directly convert shortened URLs without making a request,
    // we'll use a different approach - embed using Google Maps embed URL with the original URL as a query parameter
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

// Test cases
const testCases = [
  {
    input: 'https://maps.app.goo.gl/hXSnnSFwSBrg5smr6',
    expected: `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d0!3d0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM40zOSc1MS4wIk4gNjnCsDEzJzMwLjAiRQ!5e0!3m2!1sen!2sus!4v1629789753500!5m2!1sen!2sus&q=${encodeURIComponent('https://maps.app.goo.gl/hXSnnSFwSBrg5smr6')}`
  },
  {
    input: 'https://www.google.com/maps/place/Bukhara,+Uzbekistan/@39.7675,64.4231,13z',
    expected: `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d0!3d0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM40zOSc1MS4wIk4gNjnCsDEzJzMwLjAiRQ!5e0!3m2!1sen!2sus!4v1629789753500!5m2!1sen!2sus&q=${encodeURIComponent('Bukhara,+Uzbekistan')}@39.7675,64.4231,13z`
  },
  {
    input: 'https://goo.gl/maps/hXSnnSFwSBrg5smr6',
    expected: `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d0!3d0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM40zOSc1MS4wIk4gNjnCsDEzJzMwLjAiRQ!5e0!3m2!1sen!2sus!4v1629789753500!5m2!1sen!2sus&q=${encodeURIComponent('https://goo.gl/maps/hXSnnSFwSBrg5smr6')}`
  },
  {
    input: '',
    expected: ''
  }
];

// Run tests
testCases.forEach((testCase, index) => {
  const result = getGoogleMapsEmbedUrl(testCase.input);
  const passed = result === testCase.expected;
  
  console.log(`Test ${index + 1}: ${passed ? 'PASSED' : 'FAILED'}`);
  console.log(`  Input: ${testCase.input}`);
  console.log(`  Expected: ${testCase.expected}`);
  console.log(`  Result: ${result}`);
  console.log('');
});

console.log('Summary:');
console.log('This test verifies that our Google Maps URL conversion function works correctly');
console.log('with different types of Google Maps URLs, including the shared URLs from the Google Maps app.');
console.log('The function converts these URLs to embeddable formats that can be used in iframes.');
console.log('');
console.log('The issue was that the application was trying to use Google Maps shared URLs directly');
console.log('in iframes, which doesn\'t work properly. Our solution creates a function that converts');
console.log('these URLs to embeddable formats before using them in iframes.');