// Medieval Poetry Templates
// Structured templates for different poetic styles

import type { Mood } from './wordPools';
import { wordPools, getRandomWord, getRandomWords, capitalize } from './wordPools';

export type Style = 'haiku' | 'couplets' | 'sonnet' | 'freeverse';

// Haiku: 5-7-5 syllable structure
const haikuTemplates = [
  (mood: Mood) => {
    const adj = getRandomWord(wordPools.adjectives[mood]);
    const noun = getRandomWord(wordPools.nouns[mood]);
    const verb = getRandomWord(wordPools.verbs[mood]);
    return `${capitalize(adj)} ${noun} ${verb}\n${getRandomWord(wordPools.imagery[mood])}\n${getRandomWord(wordPools.phrases[mood])}`;
  },
  (mood: Mood) => {
    const noun1 = getRandomWord(wordPools.nouns[mood]);
    const noun2 = getRandomWord(wordPools.nouns[mood]);
    const verb = getRandomWord(wordPools.verbs[mood]);
    return `${capitalize(noun1)}s ${verb} softly\n${getRandomWord(wordPools.imagery[mood])}\n${noun2} waits below`;
  },
  (mood: Mood) => {
    const adj = getRandomWord(wordPools.adjectives[mood]);
    return `${capitalize(adj)} winds blow cold\n${getRandomWord(wordPools.imagery[mood])}\nSilence speaks the truth`;
  },
  (mood: Mood) => {
    const noun = getRandomWord(wordPools.nouns[mood]);
    return `${capitalize(noun)} fades to dust\n${getRandomWord(wordPools.imagery[mood])}\n${getRandomWord(wordPools.phrases[mood])}`;
  },
  (mood: Mood) => {
    return `The ${getRandomWord(wordPools.nouns[mood])} ${getRandomWord(wordPools.verbs[mood])}s\n${getRandomWord(wordPools.imagery[mood])}\n${getRandomWord(wordPools.phrases[mood])}`;
  }
];

// Couplets: AABB rhyme scheme, two lines per stanza
const coupletTemplates = [
  (mood: Mood) => {
    const noun1 = getRandomWord(wordPools.nouns[mood]);
    const noun2 = getRandomWord(wordPools.nouns[mood]);
    const adj1 = getRandomWord(wordPools.adjectives[mood]);
    const adj2 = getRandomWord(wordPools.adjectives[mood]);
    const verb = getRandomWord(wordPools.verbs[mood]);
    return `The ${adj1} ${noun1} does ${verb} so bright,\nWhile ${adj2} ${noun2} fills the night.

${getRandomWord(wordPools.phrases[mood])},\n${getRandomWord(wordPools.imagery[mood])}.`;
  },
  (mood: Mood) => {
    return `${getRandomWord(wordPools.phrases[mood])},\n${getRandomWord(wordPools.imagery[mood])}.

The ${getRandomWord(wordPools.adjectives[mood])} ${getRandomWord(wordPools.nouns[mood])} ${getRandomWord(wordPools.verbs[mood])}s alone,\n${getRandomWord(wordPools.imagery[mood])}.`;
  },
  (mood: Mood) => {
    const lines = [
      `In ${getRandomWord(wordPools.adjectives[mood])} lands where ${getRandomWord(wordPools.nouns[mood])}s dwell,`,
      `${getRandomWord(wordPools.imagery[mood])}.`,
      ``,
      `${getRandomWord(wordPools.phrases[mood])},`,
      `And ${getRandomWord(wordPools.verbs[mood])}s ${getRandomWord(wordPools.adverbs[mood])} still.`
    ];
    return lines.join('\n');
  }
];

// Sonnet-like: 14 lines, ABAB CDCD EFEF GG rhyme scheme (simplified)
const sonnetTemplates = [
  (mood: Mood) => {
    const noun1 = getRandomWord(wordPools.nouns[mood]);
    const noun2 = getRandomWord(wordPools.nouns[mood]);
    const noun3 = getRandomWord(wordPools.nouns[mood]);
    const adj1 = getRandomWord(wordPools.adjectives[mood]);
    const adj2 = getRandomWord(wordPools.adjectives[mood]);
    
    return `Upon the ${adj1} ${noun1} I cast mine eyes,
And see the ${noun2} ${getRandomWord(wordPools.verbs[mood])}ing ${getRandomWord(wordPools.adverbs[mood])},
${getRandomWord(wordPools.imagery[mood])},
${getRandomWord(wordPools.phrases[mood])}.

The ${adj2} ${noun3} calls across the years,
${getRandomWord(wordPools.imagery[mood])},
Through joy and through the bitter tears,
${getRandomWord(wordPools.phrases[mood])}.

What mortal hand can stay the passing time?
What voice can halt the ${getRandomWord(wordPools.nouns[mood])} in its course?
Yet in this heart, the bells of reason chime,
${getRandomWord(wordPools.phrases[mood])}.

So let it be, this ${getRandomWord(wordPools.adjectives[mood])} fate,
${getRandomWord(wordPools.imagery[mood])}.`;
  },
  (mood: Mood) => {
    return `When ${getRandomWord(wordPools.nouns[mood])}s ${getRandomWord(wordPools.verbs[mood])} across the ${getRandomWord(wordPools.adjectives[mood])} sky,
And ${getRandomWord(wordPools.imagery[mood])},
I feel the ancient spirits drawing nigh,
${getRandomWord(wordPools.phrases[mood])}.

The ${getRandomWord(wordPools.adjectives[mood])} ${getRandomWord(wordPools.nouns[mood])} whispers secrets old,
Of kings and queens and ${getRandomWord(wordPools.adjectives[mood])} deeds,
Of legends written in the stars of gold,
${getRandomWord(wordPools.imagery[mood])}.

Yet time moves on like ${getRandomWord(wordPools.nouns[mood])}s to the sea,
And all that was must fade to dust,
But in our hearts, the truth shall ever be,
${getRandomWord(wordPools.phrases[mood])}.

So raise thy voice and let the ${getRandomWord(wordPools.nouns[mood])} ring,
${getRandomWord(wordPools.imagery[mood])}.`;
  }
];

// Free Verse: Flexible structure, more organic flow
const freeVerseTemplates = [
  (mood: Mood) => {
    const words = getRandomWords(wordPools.adjectives[mood], 3);
    return `${getRandomWord(wordPools.phrases[mood])}...

The ${words[0]} ${getRandomWord(wordPools.nouns[mood])}
${getRandomWord(wordPools.verbs[mood])}s ${getRandomWord(wordPools.adverbs[mood])}
Through ${getRandomWord(wordPools.adjectives[mood])} ${getRandomWord(wordPools.nouns[mood])}s

${getRandomWord(wordPools.imagery[mood])}

${words[1]} and ${words[2]},
The ${getRandomWord(wordPools.nouns[mood])} ${getRandomWord(wordPools.verbs[mood])}s on—

${getRandomWord(wordPools.phrases[mood])}.`;
  },
  (mood: Mood) => {
    return `In ${getRandomWord(wordPools.adjectives[mood])} silence,
I hear the ${getRandomWord(wordPools.nouns[mood])} ${getRandomWord(wordPools.verbs[mood])}ing.

${getRandomWord(wordPools.imagery[mood])}

What is this ${getRandomWord(wordPools.nouns[mood])}
That ${getRandomWord(wordPools.verbs[mood])}s so ${getRandomWord(wordPools.adverbs[mood])}?

${getRandomWord(wordPools.phrases[mood])}

Only the ${getRandomWord(wordPools.adjectives[mood])} wind knows,
Whispering through ${getRandomWord(wordPools.adjectives[mood])} ${getRandomWord(wordPools.nouns[mood])}s...

${getRandomWord(wordPools.imagery[mood])}.`;
  },
  (mood: Mood) => {
    return `${capitalize(getRandomWord(wordPools.verbs[mood]))} with me,
Through ${getRandomWord(wordPools.adjectives[mood])} ${getRandomWord(wordPools.nouns[mood])}s
Where ${getRandomWord(wordPools.nouns[mood])}s ${getRandomWord(wordPools.verbs[mood])}.

${getRandomWord(wordPools.imagery[mood])}

I am the ${getRandomWord(wordPools.nouns[mood])},
${getRandomWord(wordPools.adjectives[mood])} and ${getRandomWord(wordPools.adjectives[mood])}.

${getRandomWord(wordPools.phrases[mood])}

Feel the ${getRandomWord(wordPools.nouns[mood])} ${getRandomWord(wordPools.verbs[mood])}
${getRandomWord(wordPools.adverbs[mood])}...

${getRandomWord(wordPools.imagery[mood])}.`;
  }
];

// Template collections by style
export const templates: Record<Style, ((mood: Mood) => string)[]> = {
  haiku: haikuTemplates,
  couplets: coupletTemplates,
  sonnet: sonnetTemplates,
  freeverse: freeVerseTemplates
};

// Generate a poem based on mood and style
export function generatePoem(mood: Mood, style: Style): string {
  const styleTemplates = templates[style];
  const template = styleTemplates[Math.floor(Math.random() * styleTemplates.length)];
  return template(mood);
}

// Generate multiple unique poems
export function generatePoems(mood: Mood, style: Style, count: number): string[] {
  const poems: string[] = [];
  const maxAttempts = count * 3; // Prevent infinite loops
  let attempts = 0;
  
  while (poems.length < count && attempts < maxAttempts) {
    const poem = generatePoem(mood, style);
    if (!poems.includes(poem)) {
      poems.push(poem);
    }
    attempts++;
  }
  
  return poems;
}

// Get poem title based on mood and content
export function generatePoemTitle(mood: Mood): string {
  const titlePatterns = [
    `The ${capitalize(getRandomWord(wordPools.adjectives[mood]))} ${capitalize(getRandomWord(wordPools.nouns[mood]))}`,
    `${capitalize(getRandomWord(wordPools.nouns[mood]))} of ${capitalize(getRandomWord(wordPools.adjectives[mood]))} ${capitalize(getRandomWord(wordPools.nouns[mood]))}`,
    `Upon the ${capitalize(getRandomWord(wordPools.nouns[mood]))}`,
    `${capitalize(getRandomWord(wordPools.verbs[mood]))} ${capitalize(getRandomWord(wordPools.adverbs[mood]))}`,
    `Ode to the ${capitalize(getRandomWord(wordPools.adjectives[mood]))} ${capitalize(getRandomWord(wordPools.nouns[mood]))}`,
    `${capitalize(getRandomWord(wordPools.phrases[mood]).split(' ').slice(0, 3).join(' '))}...`,
    `Whispers of ${capitalize(getRandomWord(wordPools.nouns[mood]))}`,
    `The ${capitalize(getRandomWord(wordPools.nouns[mood]))}'s ${capitalize(getRandomWord(wordPools.nouns[mood]))}`
  ];
  
  return titlePatterns[Math.floor(Math.random() * titlePatterns.length)];
}

// Get poem length estimate based on style
export function getPoemLength(style: Style): { min: number; max: number; description: string } {
  switch (style) {
    case 'haiku':
      return { min: 3, max: 3, description: '3 lines' };
    case 'couplets':
      return { min: 4, max: 8, description: '4-8 lines' };
    case 'sonnet':
      return { min: 14, max: 14, description: '14 lines' };
    case 'freeverse':
      return { min: 6, max: 20, description: '6-20 lines' };
    default:
      return { min: 4, max: 12, description: 'variable' };
  }
}
