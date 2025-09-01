import { useState, useEffect } from 'react';
import { fetchShrines, Shrine } from './api';

/**
 * Custom hook to fetch and manage shrine data
 * @returns Object containing shrines data, loading state, and error state
 */
export function useShrines() {
  const [shrines, setShrines] = useState<Shrine[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadShrines = async () => {
      try {
        setLoading(true);
        const data = await fetchShrines();
        setShrines(data);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch shrines:', err);
        setError('Failed to load shrines. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    // Create a cleanup flag to handle component unmounting
    let isMounted = true;
    
    // Use a self-invoking async function to properly handle the promise
    (async () => {
      try {
        await loadShrines();
      } catch (error) {
        // Additional error handling if needed
        if (isMounted) {
          console.error('Error in loadShrines:', error);
        }
      }
    })();
    
    // Cleanup function to prevent state updates after unmounting
    return () => {
      isMounted = false;
    };
  }, []);

  return { shrines, loading, error };
}