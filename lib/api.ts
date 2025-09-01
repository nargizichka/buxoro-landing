// API service for fetching shrine data

// Define the base URL for the API
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://api.buxoriyland.uz';
const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://api.buxoriyland.uz';

// Define types for the API response
export interface Shrine {
  _id: string;
  name: {
    uz: string;
    en: string;
    ru: string;
    tr: string;
    ar: string;
    sa?: string; // Optional as it might not be present in all records
  };
  description: {
    uz: string;
    en: string;
    ru: string;
    tr: string;
    ar: string;
    sa?: string; // Optional as it might not be present in all records
  };
  threeD: string;
  location: string;
  youtubeLink: string;
  mainImage: string;
  additionalImages: string[];
  __v?: number; // MongoDB version field, not needed for display
}

/**
 * Fetch all shrines from the API
 * @returns Promise<Shrine[]> A promise that resolves to an array of shrines
 */
export async function fetchShrines(): Promise<Shrine[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/ziyoratgohlar`);
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }
    
    const data: Shrine[] = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching shrines:', error);
    throw error;
  }
}

/**
 * Fetch a single shrine by ID
 * @param id The ID of the shrine to fetch
 * @returns Promise<Shrine> A promise that resolves to a shrine
 */
export async function fetchShrineById(id: string): Promise<Shrine> {
  try {
    const response = await fetch(`${API_BASE_URL}/ziyoratgohlar/${id}`);
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }
    
    const data: Shrine = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching shrine with ID ${id}:`, error);
    throw error;
  }
}

/**
 * Get the full URL for an image
 * @param imagePath The path to the image
 * @returns string The full URL to the image
 */
export function getImageUrl(imagePath: string): string {
  // Check if the image path is already a full URL
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }
  
  // Otherwise, prepend the base URL with uploads directory
  return `${IMAGE_BASE_URL}/uploads/${imagePath}`;
}