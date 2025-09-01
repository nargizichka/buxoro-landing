// Test function for YouTube URL transformation
const getYouTubeEmbedUrl = (url) => {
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

// Test cases
const testCases = [
  {
    input: 'https://youtu.be/z0ThD0B6jXg?si=TIHBb_2uUMJXnuTA',
    expected: 'https://www.youtube.com/embed/z0ThD0B6jXg'
  },
  {
    input: 'https://www.youtube.com/watch?v=z0ThD0B6jXg',
    expected: 'https://www.youtube.com/embed/z0ThD0B6jXg'
  },
  {
    input: 'https://www.youtube.com/watch?v=z0ThD0B6jXg&feature=youtu.be',
    expected: 'https://www.youtube.com/embed/z0ThD0B6jXg'
  },
  {
    input: 'https://youtu.be/z0ThD0B6jXg',
    expected: 'https://www.youtube.com/embed/z0ThD0B6jXg'
  },
  {
    input: '',
    expected: ''
  }
];

// Run tests
testCases.forEach((testCase, index) => {
  const result = getYouTubeEmbedUrl(testCase.input);
  const passed = result === testCase.expected;
  
  console.log(`Test ${index + 1}: ${passed ? 'PASSED' : 'FAILED'}`);
  console.log(`  Input: ${testCase.input}`);
  console.log(`  Expected: ${testCase.expected}`);
  console.log(`  Result: ${result}`);
  console.log('');
});