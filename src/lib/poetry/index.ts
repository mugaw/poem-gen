// Poetry Engine - Main exports
export type { Mood } from './wordPools';
export { 
  wordPools, 
  rhymeSounds, 
  getRandomWord, 
  getRandomWords, 
  capitalize
} from './wordPools';

export type { Style } from './templates';
export { 
  templates, 
  generatePoem, 
  generatePoems, 
  generatePoemTitle, 
  getPoemLength
} from './templates';

import type { Mood, Style } from './wordPools';
import { generatePoem as genPoem, generatePoemTitle as genTitle } from './templates';

// Poem metadata interface
export interface Poem {
  id: string;
  title: string;
  content: string;
  mood: Mood;
  style: string;
  createdAt: number;
  isFavorite: boolean;
  author?: string;
}

// Generate a complete poem with metadata
export function createPoem(mood: Mood, style: string): Poem {
  return {
    id: `poem_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    title: genTitle(mood),
    content: genPoem(mood, style as Style),
    mood,
    style,
    createdAt: Date.now(),
    isFavorite: false
  };
}

// Mood display names and descriptions
export const moodInfo: Record<Mood, { name: string; description: string; icon: string; color: string }> = {
  love: {
    name: 'Love',
    description: 'Passionate verses of devotion and desire',
    icon: 'Heart',
    color: '#e74c3c'
  },
  war: {
    name: 'War',
    description: 'Epic tales of battle and valor',
    icon: 'Sword',
    color: '#c0392b'
  },
  nature: {
    name: 'Nature',
    description: 'Odes to the wild and natural world',
    icon: 'Leaf',
    color: '#27ae60'
  },
  darkness: {
    name: 'Darkness',
    description: 'Shadowy verses of mystery and dread',
    icon: 'Moon',
    color: '#8e44ad'
  },
  hope: {
    name: 'Hope',
    description: 'Uplifting words of promise and light',
    icon: 'Sun',
    color: '#f39c12'
  },
  honor: {
    name: 'Honor',
    description: 'Noble oaths of duty and loyalty',
    icon: 'Crown',
    color: '#d4af37'
  },
  fantasy: {
    name: 'Fantasy',
    description: 'Magical realms of wonder and myth',
    icon: 'Sparkles',
    color: '#3498db'
  }
};

// Style display names and descriptions
export const styleInfo: Record<string, { name: string; description: string; structure: string }> = {
  haiku: {
    name: 'Haiku',
    description: 'Ancient three-line form with 5-7-5 syllables',
    structure: '3 lines, 5-7-5 syllables'
  },
  couplets: {
    name: 'Couplets',
    description: 'Pairs of rhyming lines in rhythmic harmony',
    structure: 'Rhyming pairs (AABB)'
  },
  sonnet: {
    name: 'Sonnet-like',
    description: 'Fourteen lines of structured elegance',
    structure: '14 lines (ABAB CDCD EFEF GG)'
  },
  freeverse: {
    name: 'Free Verse',
    description: 'Unbound expression flowing freely',
    structure: 'Variable, organic flow'
  }
};

// All moods and styles for UI
export const allMoods: Mood[] = ['love', 'war', 'nature', 'darkness', 'hope', 'honor', 'fantasy'];
export const allStyles = ['haiku', 'couplets', 'sonnet', 'freeverse'];
