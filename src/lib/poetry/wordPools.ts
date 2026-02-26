// Medieval Poetry Word Pools
// Organized by mood and category for dynamic poem generation

export type Mood = 'love' | 'war' | 'nature' | 'darkness' | 'hope' | 'honor' | 'fantasy';
export type Style = 'haiku' | 'couplets' | 'sonnet' | 'freeverse';

interface WordPools {
  nouns: Record<Mood, string[]>;
  verbs: Record<Mood, string[]>;
  adjectives: Record<Mood, string[]>;
  adverbs: Record<Mood, string[]>;
  imagery: Record<Mood, string[]>;
  phrases: Record<Mood, string[]>;
}

export const wordPools: WordPools = {
  nouns: {
    love: [
      'heart', 'soul', 'beloved', 'embrace', 'kiss', 'tears', 'rose', 'dove',
      'passion', 'devotion', 'longing', 'desire', 'affection', 'tender', 'charm',
      'beauty', 'grace', 'maiden', 'knight', 'vow', 'pledge', 'eternity', 'flame'
    ],
    war: [
      'blade', 'shield', 'armor', 'battle', 'victory', 'defeat', 'blood', 'courage',
      'warrior', 'sword', 'spear', 'charge', 'siege', 'fortress', 'banner', 'horse',
      'commander', 'soldier', 'wound', 'glory', 'honor', 'sacrifice', 'death', 'conquest'
    ],
    nature: [
      'forest', 'mountain', 'river', 'meadow', 'breeze', 'sunset', 'dawn', 'star',
      'oak', 'willow', 'flower', 'thunder', 'rain', 'snow', 'leaf', 'bird',
      'wolf', 'deer', 'stream', 'valley', 'horizon', 'cloud', 'mist', 'moon'
    ],
    darkness: [
      'shadow', 'night', 'void', 'abyss', 'sorrow', 'despair', 'ghost', 'raven',
      'crypt', 'tomb', 'curse', 'doom', 'fear', 'madness', 'whisper', 'silence',
      'corpse', 'skeleton', 'witch', 'demon', 'soul', 'spirit', 'grave', 'twilight'
    ],
    hope: [
      'light', 'dawn', 'morning', 'dream', 'wish', 'prayer', 'miracle', 'blessing',
      'future', 'tomorrow', 'promise', 'faith', 'trust', 'joy', 'laughter', 'smile',
      'victory', 'triumph', 'renewal', 'birth', 'growth', 'bloom', 'rainbow', 'star'
    ],
    honor: [
      'oath', 'code', 'duty', 'loyalty', 'crown', 'throne', 'kingdom', 'realm',
      'noble', 'lord', 'lady', 'knight', 'champion', 'crest', 'sigil', 'banner',
      'legacy', 'ancestor', 'bloodline', 'tradition', 'ceremony', 'ritual', 'sacred', 'eternal'
    ],
    fantasy: [
      'dragon', 'phoenix', 'unicorn', 'griffin', 'wizard', 'sorcerer', 'enchantment', 'spell',
      'crystal', 'amulet', 'potion', 'portal', 'realm', 'dimension', 'fairy', 'elf',
      'dwarf', 'goblin', 'treasure', 'quest', 'prophecy', 'destiny', 'magic', 'mystic'
    ]
  },

  verbs: {
    love: [
      'adore', 'cherish', 'embrace', 'desire', 'yearn', 'worship', 'devote', 'promise',
      'whisper', 'tremble', 'surrender', 'melt', 'bloom', 'shine', 'dance', 'sing'
    ],
    war: [
      'charge', 'strike', 'defend', 'conquer', 'slay', 'rally', 'march', 'battle',
      'bleed', 'sacrifice', 'vanquish', 'triumph', 'fall', 'rise', 'fight', 'command'
    ],
    nature: [
      'bloom', 'wither', 'flow', 'grow', 'dance', 'sway', 'whisper', 'roar',
      'shine', 'fade', 'awaken', 'slumber', 'wander', 'drift', 'soar', 'cascade'
    ],
    darkness: [
      'creep', 'lurk', 'haunt', 'consume', 'devour', 'whisper', 'scream', 'weep',
      'decay', 'corrupt', 'curse', 'doom', 'shadow', 'fade', 'vanish', 'descend'
    ],
    hope: [
      'rise', 'shine', 'bloom', 'soar', 'believe', 'dream', 'aspire', 'strive',
      'overcome', 'triumph', 'heal', 'renew', 'awaken', 'illuminate', 'inspire', 'uplift'
    ],
    honor: [
      'swear', 'protect', 'serve', 'defend', 'uphold', 'maintain', 'preserve', 'guard',
      'lead', 'command', 'inspire', 'sacrifice', 'dedicate', 'commit', 'fulfill', 'honor'
    ],
    fantasy: [
      'enchant', 'transform', 'conjure', 'summon', 'cast', 'weave', 'transcend', 'manifest',
      'discover', 'explore', 'venture', 'quest', 'prophesy', 'awaken', 'bind', 'release'
    ]
  },

  adjectives: {
    love: [
      'tender', 'passionate', 'eternal', 'burning', 'gentle', 'fierce', 'devoted', 'yearning',
      'radiant', 'enchanting', 'beloved', 'precious', 'delicate', 'intoxicating', 'sweet', 'ardent'
    ],
    war: [
      'fierce', 'bloody', 'glorious', 'brave', 'mighty', 'ruthless', 'valiant', 'savage',
      'triumphant', 'fallen', 'broken', 'unyielding', 'fearless', 'relentless', 'proud', 'defiant'
    ],
    nature: [
      'verdant', 'ancient', 'wild', 'serene', 'majestic', 'gentle', 'fierce', 'eternal',
      'blossoming', 'withering', 'crystal', 'golden', 'crimson', 'silvery', 'misty', 'vast'
    ],
    darkness: [
      'shadowed', 'endless', 'hollow', 'haunting', 'forbidden', 'cursed', 'dreadful', 'somber',
      'ghostly', 'macabre', 'sinister', 'melancholic', 'desolate', 'abyssal', 'nocturnal', 'bleak'
    ],
    hope: [
      'bright', 'renewed', 'promising', 'uplifting', 'inspiring', 'triumphant', 'healing', 'joyful',
      'radiant', 'blessed', 'miraculous', 'boundless', 'resilient', 'shining', 'golden', 'pure'
    ],
    honor: [
      'noble', 'sacred', 'ancient', 'unbroken', 'steadfast', 'loyal', 'righteous', 'dignified',
      'honorable', 'pure', 'true', 'valiant', 'noble', 'grand', 'solemn', 'eternal'
    ],
    fantasy: [
      'magical', 'mystical', 'enchanted', 'otherworldly', 'legendary', 'mythic', 'arcane', 'ethereal',
      'shimmering', 'crystalline', 'ancient', 'forgotten', 'hidden', 'sacred', 'cursed', 'divine'
    ]
  },

  adverbs: {
    love: [
      'tenderly', 'passionately', 'eternally', 'fiercely', 'gently', 'devotedly', 'sweetly', 'ardently'
    ],
    war: [
      'fiercely', 'bravely', 'gloriously', 'mightily', 'valiantly', 'relentlessly', 'proudly', 'defiantly'
    ],
    nature: [
      'serenely', 'wildly', 'gently', 'majestically', 'silently', 'softly', 'slowly', 'freely'
    ],
    darkness: [
      'darkly', 'silently', 'endlessly', 'hauntingly', 'dreadfully', 'somberly', 'ghostly', 'bleakly'
    ],
    hope: [
      'brightly', 'joyfully', 'triumphantly', 'inspiringly', 'resiliently', 'shiningly', 'purely', 'blessedly'
    ],
    honor: [
      'nobly', 'sacredly', 'steadfastly', 'loyally', 'righteously', 'dignifiedly', 'honorably', 'truly'
    ],
    fantasy: [
      'magically', 'mystically', 'ethereally', 'legendarily', 'arcanely', 'shimmeringly', 'divinely', 'otherworldly'
    ]
  },

  imagery: {
    love: [
      'two flames merging as one',
      'roses blooming in winter snow',
      'moonlight upon still waters',
      'hearts beating in perfect time',
      'golden chains of devotion',
      'tears of joy like diamonds',
      'souls intertwined like vines',
      'a kiss that stops all time'
    ],
    war: [
      'swords clashing like thunder',
      'banners flying in crimson dawn',
      'shields shattered upon the field',
      'horses charging through smoke',
      'armor gleaming in firelight',
      'towers falling to dust',
      'blood staining ancient stones',
      'victory horns echoing far'
    ],
    nature: [
      'mist rising from silent lakes',
      'ancient oaks touching the sky',
      'rivers singing to the sea',
      'stars scattered like diamond dust',
      'wolves howling at the moon',
      'petals dancing on the breeze',
      'mountains wearing crowns of snow',
      'dewdrops gilding morning grass'
    ],
    darkness: [
      'shadows consuming the light',
      'ravens circling silent towers',
      'whispers from forgotten graves',
      'moonlight through shattered glass',
      'chains rattling in the void',
      'eyes gleaming in the black',
      'cold fingers clutching hearts',
      'eternal night without stars'
    ],
    hope: [
      'dawn breaking through the storm',
      'single candle in the dark',
      'seeds sprouting through stone',
      'rainbow after the tempest',
      'hands reaching toward the sun',
      'birds singing at first light',
      'wounds healing into scars',
      'stars guiding lost travelers'
    ],
    honor: [
      'oaths sworn upon sacred steel',
      'banners raised to ancient winds',
      'crowns passed through generations',
      'knights kneeling before kings',
      'bloodlines traced in gold',
      'swords pledged to the realm',
      'ceremonies under moonlight',
      'legends carved in stone'
    ],
    fantasy: [
      'dragons soaring through clouds',
      'crystals humming with power',
      'portals opening to realms unknown',
      'spells woven in silver light',
      'phoenix rising from ashes',
      'enchanted forests whispering secrets',
      'treasures guarded by ancient magic',
      'prophecies written in starlight'
    ]
  },

  phrases: {
    love: [
      'My heart beats only for thee',
      'In thine eyes, I find my home',
      'Eternal as the stars above',
      'Two souls, one destiny',
      'Love deeper than the ocean',
      'Forever bound by sacred vow',
      'Thy name upon my lips',
      'A flame that never dies'
    ],
    war: [
      'Victory or death, we rise',
      'Steel meets steel, honor calls',
      'For glory, for the realm',
      'No retreat, no surrender',
      'Blood for blood, we stand',
      'The battlefield is our throne',
      'Conquer or be conquered',
      'Legends born from ashes'
    ],
    nature: [
      'The earth speaks in whispers',
      'Seasons turn, life renews',
      'Wild and free as the wind',
      'Nature knows no master',
      'In silence, wisdom grows',
      'The mountain watches all',
      'Rivers carve their own path',
      'Stars guide the wanderer'
    ],
    darkness: [
      'In shadow, truth is revealed',
      'The abyss stares back',
      'Night consumes the fading light',
      'Fear is the only truth',
      'Darkness knows thy name',
      'The void calls us all',
      'Madness wears a kind face',
      'Death is but the beginning'
    ],
    hope: [
      'Light pierces the darkest night',
      'Tomorrow brings new promise',
      'Faith moves mountains eternal',
      'The dawn always returns',
      'Hope springs eternal, unbroken',
      'Rise again, stronger still',
      'Believe in the impossible',
      'Miracles grace the faithful'
    ],
    honor: [
      'An oath sworn is sacred',
      'Honor above life itself',
      'The code guides our way',
      'Legacy lives through deeds',
      'Noble blood, noble heart',
      'Serve with unwavering devotion',
      'Truth is our shield',
      'Glory to the eternal realm'
    ],
    fantasy: [
      'Magic flows through all things',
      'Destiny weaves its own tale',
      'The prophecy must be fulfilled',
      'Adventure calls the brave',
      'Wonders beyond imagination wait',
      'Ancient powers awaken now',
      'The quest begins today',
      'Myths become reality here'
    ]
  }
};

// Rhyme schemes and word endings for different moods
export const rhymeSounds: Record<Mood, { words: string[]; endings: string[] }> = {
  love: {
    words: ['love', 'dove', 'above', 'glove', 'shove'],
    endings: ['ove', 'ear', 'art', 'ight', 'ace', 'ame', 'ine', 'oon']
  },
  war: {
    words: ['war', 'far', 'star', 'scar', 'mar'],
    endings: ['ar', 'or', 'er', 'ade', 'ain', 'all', 'and', 'ent']
  },
  nature: {
    words: ['tree', 'free', 'sea', 'bee', 'knee'],
    endings: ['ee', 'ow', 'oom', 'ark', 'ass', 'eed', 'eet', 'eam']
  },
  darkness: {
    words: ['night', 'fright', 'sight', 'light', 'might'],
    endings: ['ight', 'oom', 'ark', 'ead', 'eath', 'ell', 'ess', 'ore']
  },
  hope: {
    words: ['hope', 'rope', 'slope', 'scope', 'cope'],
    endings: ['ope', 'eam', 'ear', 'oom', 'ise', 'ive', 'ow', 'ue']
  },
  honor: {
    words: ['honor', 'upon', 'dawn', 'gone', 'lawn'],
    endings: ['or', 'on', 'an', 'en', 'in', 'un', 'am', 'em']
  },
  fantasy: {
    words: ['magic', 'tragic', 'logic', 'topic', 'chronic'],
    endings: ['ic', 'al', 'en', 'ar', 'ir', 'ur', 'ay', 'oy']
  }
};

// Helper function to get random word from pool
export function getRandomWord(pool: string[]): string {
  return pool[Math.floor(Math.random() * pool.length)];
}

// Helper function to get multiple random words
export function getRandomWords(pool: string[], count: number): string[] {
  const shuffled = [...pool].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

// Helper function to capitalize first letter
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
