import { useState, useEffect, useCallback } from 'react';
import type { Poem, Mood } from '@/lib/poetry';

const STORAGE_KEY = 'poets_forge_saved_poems';

export function useSavedPoems() {
  const [savedPoems, setSavedPoems] = useState<Poem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load saved poems from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setSavedPoems(parsed);
      }
    } catch (error) {
      console.error('Error loading saved poems:', error);
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever poems change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(savedPoems));
      } catch (error) {
        console.error('Error saving poems:', error);
      }
    }
  }, [savedPoems, isLoaded]);

  const savePoem = useCallback((poem: Poem) => {
    setSavedPoems(prev => {
      // Check if poem already exists
      if (prev.some(p => p.id === poem.id)) {
        return prev;
      }
      return [poem, ...prev];
    });
  }, []);

  const deletePoem = useCallback((id: string) => {
    setSavedPoems(prev => prev.filter(p => p.id !== id));
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setSavedPoems(prev =>
      prev.map(p =>
        p.id === id ? { ...p, isFavorite: !p.isFavorite } : p
      )
    );
  }, []);

  const getPoemsByMood = useCallback((mood: Mood | 'all') => {
    if (mood === 'all') return savedPoems;
    return savedPoems.filter(p => p.mood === mood);
  }, [savedPoems]);

  const getFavoritePoems = useCallback(() => {
    return savedPoems.filter(p => p.isFavorite);
  }, [savedPoems]);

  const clearAllPoems = useCallback(() => {
    setSavedPoems([]);
  }, []);

  const hasPoem = useCallback((id: string) => {
    return savedPoems.some(p => p.id === id);
  }, [savedPoems]);

  return {
    savedPoems,
    isLoaded,
    savePoem,
    deletePoem,
    toggleFavorite,
    getPoemsByMood,
    getFavoritePoems,
    clearAllPoems,
    hasPoem
  };
}
