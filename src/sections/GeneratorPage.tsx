import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Copy, 
  Check, 
  Save, 
  RefreshCw, 
  Heart,
  Wand2,
  Flame,
  Sword,
  Leaf,
  Moon,
  Sun,
  Crown,
  Stars,
  ScrollText
} from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { createPoem, allMoods, allStyles, moodInfo, styleInfo, type Mood } from '@/lib/poetry';
import type { Poem } from '@/lib/poetry';
import gsap from 'gsap';

interface GeneratorPageProps {
  onSavePoem: (poem: Poem) => void;
  savedPoems: Poem[];
}

const moodIcons: Record<Mood, typeof Heart> = {
  love: Heart,
  war: Sword,
  nature: Leaf,
  darkness: Moon,
  hope: Sun,
  honor: Crown,
  fantasy: Stars
};

function InkRevealText({ text, isRevealing }: { text: string; isRevealing: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!containerRef.current || !isRevealing) return;
    
    const lines = containerRef.current.querySelectorAll('.poem-line');
    
    gsap.fromTo(lines,
      { 
        opacity: 0, 
        x: -20,
        filter: 'blur(4px)'
      },
      { 
        opacity: 1, 
        x: 0,
        filter: 'blur(0px)',
        duration: 0.6,
        stagger: 0.15,
        ease: 'power2.out'
      }
    );
  }, [text, isRevealing]);

  return (
    <div ref={containerRef} className="font-body text-lg md:text-xl leading-relaxed text-ink-dark whitespace-pre-line">
      {text.split('\n').map((line, i) => (
        <div key={i} className="poem-line min-h-[1.5em]">
          {line || '\u00A0'}
        </div>
      ))}
    </div>
  );
}

export function GeneratorPage({ onSavePoem, savedPoems }: GeneratorPageProps) {
  const [selectedMood, setSelectedMood] = useState<Mood>('love');
  const [selectedStyle, setSelectedStyle] = useState('sonnet');
  const [intensity, setIntensity] = useState([50]);
  const [complexity, setComplexity] = useState([50]);
  const [generatedPoem, setGeneratedPoem] = useState<Poem | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const generatePoem = async () => {
    setIsGenerating(true);
    setIsRevealing(false);
    
    // Simulate generation delay for effect
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const poem = createPoem(selectedMood, selectedStyle);
    setGeneratedPoem(poem);
    setIsGenerating(false);
    setIsRevealing(true);
    setIsSaved(savedPoems.some(p => p.id === poem.id));
  };

  const handleCopy = async () => {
    if (!generatedPoem) return;
    await navigator.clipboard.writeText(`${generatedPoem.title}\n\n${generatedPoem.content}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = () => {
    if (!generatedPoem) return;
    onSavePoem(generatedPoem);
    setIsSaved(true);
  };

  const handleRegenerate = () => {
    generatePoem();
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Wand2 className="w-6 h-6 text-gold" />
            <h1 className="font-medieval text-3xl md:text-4xl text-gold">
              The Forging Chamber
            </h1>
            <Wand2 className="w-6 h-6 text-gold" />
          </div>
          <p className="text-parchment/60 max-w-xl mx-auto">
            Select your muse, choose your form, and let the ancient words flow through you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Controls Panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {/* Mood Selection */}
            <div className="parchment-card p-6">
              <h3 className="font-medieval text-lg text-gold mb-4 flex items-center gap-2">
                <Flame className="w-5 h-5" />
                Choose Your Muse
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {allMoods.map((mood) => {
                  const MoodIcon = moodIcons[mood];
                  const info = moodInfo[mood];
                  const isSelected = selectedMood === mood;
                  
                  return (
                    <motion.button
                      key={mood}
                      onClick={() => setSelectedMood(mood)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`relative p-4 rounded-lg border transition-all duration-300 ${
                        isSelected
                          ? 'border-gold bg-gold/10'
                          : 'border-gold/20 hover:border-gold/40 bg-transparent'
                      }`}
                    >
                      <div className="flex flex-col items-center gap-2">
                        <MoodIcon 
                          className="w-6 h-6 transition-colors"
                          style={{ color: isSelected ? info.color : 'rgba(245, 230, 200, 0.5)' }}
                        />
                        <span className={`font-medieval text-sm ${isSelected ? 'text-gold' : 'text-parchment/60'}`}>
                          {info.name}
                        </span>
                      </div>
                      {isSelected && (
                        <motion.div
                          layoutId="moodSelection"
                          className="absolute inset-0 border-2 border-gold rounded-lg"
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                      )}
                    </motion.button>
                  );
                })}
              </div>
              <p className="mt-3 text-sm text-parchment/50">
                {moodInfo[selectedMood].description}
              </p>
            </div>

            {/* Style Selection */}
            <div className="parchment-card p-6">
              <h3 className="font-medieval text-lg text-gold mb-4 flex items-center gap-2">
                <ScrollText className="w-5 h-5" />
                Select Your Form
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {allStyles.map((style) => {
                  const info = styleInfo[style];
                  const isSelected = selectedStyle === style;
                  
                  return (
                    <motion.button
                      key={style}
                      onClick={() => setSelectedStyle(style)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`relative p-4 rounded-lg border text-left transition-all duration-300 ${
                        isSelected
                          ? 'border-gold bg-gold/10'
                          : 'border-gold/20 hover:border-gold/40 bg-transparent'
                      }`}
                    >
                      <span className={`font-medieval block ${isSelected ? 'text-gold' : 'text-parchment/70'}`}>
                        {info.name}
                      </span>
                      <span className="text-xs text-parchment/40 block mt-1">
                        {info.structure}
                      </span>
                      {isSelected && (
                        <motion.div
                          layoutId="styleSelection"
                          className="absolute inset-0 border-2 border-gold rounded-lg"
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Sliders */}
            <div className="parchment-card p-6 space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-medieval text-gold">Tone Intensity</span>
                  <span className="text-parchment/60 text-sm">{intensity[0]}%</span>
                </div>
                <Slider
                  value={intensity}
                  onValueChange={setIntensity}
                  max={100}
                  step={10}
                  className="w-full"
                />
                <div className="flex justify-between mt-1 text-xs text-parchment/40">
                  <span>Subtle</span>
                  <span>Intense</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-medieval text-gold">Word Complexity</span>
                  <span className="text-parchment/60 text-sm">{complexity[0]}%</span>
                </div>
                <Slider
                  value={complexity}
                  onValueChange={setComplexity}
                  max={100}
                  step={10}
                  className="w-full"
                />
                <div className="flex justify-between mt-1 text-xs text-parchment/40">
                  <span>Simple</span>
                  <span>Arcane</span>
                </div>
              </div>
            </div>

            {/* Generate Button */}
            <motion.button
              onClick={generatePoem}
              disabled={isGenerating}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full relative group"
            >
              <div className="absolute inset-0 bg-gold/30 blur-xl rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-gold via-gold-light to-gold text-midnight font-medieval text-lg tracking-wider rounded-lg overflow-hidden">
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    <span>Forging Verse...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>Forge Poem</span>
                  </>
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </div>
            </motion.button>
          </motion.div>

          {/* Poem Display */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="relative"
          >
            <AnimatePresence mode="wait">
              {generatedPoem ? (
                <motion.div
                  key="poem"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="scroll-card p-8 md:p-10 min-h-[500px]"
                >
                  {/* Poem Header */}
                  <div className="text-center mb-8">
                    <motion.h2
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="font-medieval text-2xl md:text-3xl text-ink mb-2"
                    >
                      {generatedPoem.title}
                    </motion.h2>
                    <div className="flex items-center justify-center gap-4 text-sm text-ink-light">
                      <span className="flex items-center gap-1">
                        {(() => {
                          const Icon = moodIcons[generatedPoem.mood];
                          return <Icon className="w-4 h-4" style={{ color: moodInfo[generatedPoem.mood].color }} />;
                        })()}
                        {moodInfo[generatedPoem.mood].name}
                      </span>
                      <span>•</span>
                      <span>{styleInfo[generatedPoem.style]?.name}</span>
                    </div>
                  </div>

                  {/* Poem Content */}
                  <div className="mb-8">
                    <InkRevealText text={generatedPoem.content} isRevealing={isRevealing} />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-6 border-t border-ink/10">
                    <motion.button
                      onClick={handleCopy}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-ink/5 hover:bg-ink/10 text-ink transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-green-600" />
                          <span className="text-sm">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span className="text-sm">Copy</span>
                        </>
                      )}
                    </motion.button>

                    <motion.button
                      onClick={handleSave}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                        isSaved
                          ? 'bg-gold/20 text-gold'
                          : 'bg-ink/5 hover:bg-ink/10 text-ink'
                      }`}
                    >
                      <Save className="w-4 h-4" />
                      <span className="text-sm">{isSaved ? 'Saved' : 'Save'}</span>
                    </motion.button>

                    <motion.button
                      onClick={handleRegenerate}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-ink/5 hover:bg-ink/10 text-ink transition-colors"
                    >
                      <RefreshCw className="w-4 h-4" />
                      <span className="text-sm">Regenerate</span>
                    </motion.button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="scroll-card p-8 md:p-10 min-h-[500px] flex flex-col items-center justify-center text-center"
                >
                  <div className="w-24 h-24 rounded-full bg-ink/5 flex items-center justify-center mb-6">
                    <Sparkles className="w-10 h-10 text-ink/30" />
                  </div>
                  <h3 className="font-medieval text-xl text-ink mb-2">
                    No Verse Forged Yet
                  </h3>
                  <p className="text-ink-light max-w-xs">
                    Select your preferences and click &quot;Forge Poem&quot; to create your first masterpiece.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Decorative corners */}
            <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-gold/30" />
            <div className="absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-gold/30" />
            <div className="absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-gold/30" />
            <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-gold/30" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
