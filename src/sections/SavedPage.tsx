import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Scroll, 
  Heart, 
  Trash2, 
  Copy, 
  Check,
  Filter,
  X,
  Feather,
  BookOpen
} from 'lucide-react';
import type { Poem, Mood } from '@/lib/poetry';
import { moodInfo, allMoods } from '@/lib/poetry';

interface SavedPageProps {
  savedPoems: Poem[];
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

function ScrollCard({ 
  poem, 
  onDelete, 
  onToggleFavorite,
  onCopy
}: { 
  poem: Poem; 
  onDelete: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onCopy: (content: string) => void;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  
  const handleCopy = async () => {
    await onCopy(`${poem.title}\n\n${poem.content}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5 }}
      className="group relative"
    >
      {/* Scroll top roller */}
      <div className="absolute -top-3 left-0 right-0 h-6 bg-gradient-to-r from-amber-800 via-amber-700 to-amber-800 rounded-full shadow-lg z-10">
        <div className="absolute inset-x-2 top-1 h-1 bg-amber-900/50 rounded-full" />
      </div>
      
      {/* Scroll body */}
      <div 
        className="relative pt-6 pb-4 px-6 rounded-lg cursor-pointer transition-all duration-300"
        style={{
          background: 'linear-gradient(180deg, #f5e6c8 0%, #e8d4a8 100%)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.3), inset 0 0 60px rgba(139, 69, 19, 0.1)'
        }}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {/* Parchment texture */}
        <div 
          className="absolute inset-0 opacity-20 rounded-lg pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            mixBlendMode: 'multiply'
          }}
        />

        {/* Content */}
        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-medieval text-lg text-ink line-clamp-1">
                {poem.title}
              </h3>
              <div className="flex items-center gap-2 text-xs text-ink-light mt-1">
                <span 
                  className="px-2 py-0.5 rounded-full"
                  style={{ 
                    backgroundColor: `${moodInfo[poem.mood].color}20`,
                    color: moodInfo[poem.mood].color 
                  }}
                >
                  {moodInfo[poem.mood].name}
                </span>
                <span>•</span>
                <span>{new Date(poem.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
            
            {/* Favorite button */}
            <motion.button
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(poem.id);
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`p-2 rounded-full transition-colors ${
                poem.isFavorite 
                  ? 'text-red-500 bg-red-500/10' 
                  : 'text-ink-light hover:text-red-400 hover:bg-red-500/10'
              }`}
            >
              <Heart className={`w-4 h-4 ${poem.isFavorite ? 'fill-current' : ''}`} />
            </motion.button>
          </div>

          {/* Preview / Full content */}
          <AnimatePresence>
            {isExpanded ? (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="pt-4 border-t border-ink/10">
                  <pre className="font-body text-ink-dark whitespace-pre-wrap text-sm leading-relaxed">
                    {poem.content}
                  </pre>
                </div>
              </motion.div>
            ) : (
              <p className="font-body text-ink-light text-sm line-clamp-3">
                {poem.content}
              </p>
            )}
          </AnimatePresence>

          {/* Actions */}
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-ink/10">
            <div className="flex items-center gap-2">
              <motion.button
                onClick={(e) => {
                  e.stopPropagation();
                  handleCopy();
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-1 px-3 py-1.5 rounded-md bg-ink/5 hover:bg-ink/10 text-ink-light text-xs transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-green-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </>
                )}
              </motion.button>
              
              <motion.button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(poem.id);
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-1 px-3 py-1.5 rounded-md bg-red-500/5 hover:bg-red-500/10 text-red-400 text-xs transition-colors"
              >
                <Trash2 className="w-3 h-3" />
                <span>Delete</span>
              </motion.button>
            </div>
            
            <span className="text-xs text-ink-light">
              {isExpanded ? 'Click to collapse' : 'Click to expand'}
            </span>
          </div>
        </div>
      </div>
      
      {/* Scroll bottom roller */}
      <div className="absolute -bottom-3 left-0 right-0 h-6 bg-gradient-to-r from-amber-800 via-amber-700 to-amber-800 rounded-full shadow-lg z-10">
        <div className="absolute inset-x-2 top-1 h-1 bg-amber-900/50 rounded-full" />
      </div>

      {/* Hover glow effect */}
      <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div 
          className="absolute inset-0 rounded-lg"
          style={{
            boxShadow: '0 0 30px rgba(212, 175, 55, 0.3)',
          }}
        />
      </div>
    </motion.div>
  );
}

export function SavedPage({ savedPoems, onDelete, onToggleFavorite }: SavedPageProps) {
  const [filterMood, setFilterMood] = useState<Mood | 'all'>('all');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const filteredPoems = useMemo(() => {
    let poems = savedPoems;
    
    if (filterMood !== 'all') {
      poems = poems.filter(p => p.mood === filterMood);
    }
    
    if (showFavoritesOnly) {
      poems = poems.filter(p => p.isFavorite);
    }
    
    return poems.sort((a, b) => {
      // Sort favorites first, then by date
      if (a.isFavorite && !b.isFavorite) return -1;
      if (!a.isFavorite && b.isFavorite) return 1;
      return b.createdAt - a.createdAt;
    });
  }, [savedPoems, filterMood, showFavoritesOnly]);

  const handleCopy = async (content: string) => {
    await navigator.clipboard.writeText(content);
  };

  const clearFilters = () => {
    setFilterMood('all');
    setShowFavoritesOnly(false);
  };

  const hasActiveFilters = filterMood !== 'all' || showFavoritesOnly;

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Scroll className="w-6 h-6 text-gold" />
            <h1 className="font-medieval text-3xl md:text-4xl text-gold">
              Saved Manuscripts
            </h1>
            <Scroll className="w-6 h-6 text-gold" />
          </div>
          <p className="text-parchment/60 max-w-xl mx-auto">
            Your collection of forged verses, preserved for eternity.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-8"
        >
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20">
            <BookOpen className="w-4 h-4 text-gold" />
            <span className="text-sm text-parchment">
              <strong className="text-gold">{savedPoems.length}</strong> poems saved
            </span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20">
            <Heart className="w-4 h-4 text-red-400" />
            <span className="text-sm text-parchment">
              <strong className="text-red-400">{savedPoems.filter(p => p.isFavorite).length}</strong> favorites
            </span>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="parchment-card p-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gold" />
                <span className="font-medieval text-gold text-sm">Filter by:</span>
              </div>
              
              {/* Mood filter */}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setFilterMood('all')}
                  className={`px-3 py-1.5 rounded-full text-xs font-medieval transition-all ${
                    filterMood === 'all'
                      ? 'bg-gold text-midnight'
                      : 'bg-gold/10 text-parchment/70 hover:bg-gold/20'
                  }`}
                >
                  All
                </button>
                {allMoods.map(mood => (
                  <button
                    key={mood}
                    onClick={() => setFilterMood(mood)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medieval transition-all ${
                      filterMood === mood
                        ? 'text-midnight'
                        : 'text-parchment/70 hover:bg-opacity-20'
                    }`}
                    style={{
                      backgroundColor: filterMood === mood 
                        ? moodInfo[mood].color 
                        : `${moodInfo[mood].color}20`
                    }}
                  >
                    {moodInfo[mood].name}
                  </button>
                ))}
              </div>

              <div className="h-6 w-px bg-gold/20 hidden sm:block" />

              {/* Favorites toggle */}
              <button
                onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medieval transition-all ${
                  showFavoritesOnly
                    ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                    : 'bg-transparent text-parchment/50 border border-gold/20 hover:border-gold/40'
                }`}
              >
                <Heart className={`w-3 h-3 ${showFavoritesOnly ? 'fill-current' : ''}`} />
                Favorites Only
              </button>

              {/* Clear filters */}
              {hasActiveFilters && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  onClick={clearFilters}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs text-parchment/50 hover:text-parchment transition-colors"
                >
                  <X className="w-3 h-3" />
                  Clear
                </motion.button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Poems Grid */}
        {filteredPoems.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredPoems.map((poem, index) => (
                <motion.div
                  key={poem.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <ScrollCard
                    poem={poem}
                    onDelete={onDelete}
                    onToggleFavorite={onToggleFavorite}
                    onCopy={handleCopy}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 rounded-full bg-gold/5 flex items-center justify-center mx-auto mb-6">
              <Feather className="w-10 h-10 text-gold/30" />
            </div>
            <h3 className="font-medieval text-xl text-parchment mb-2">
              {savedPoems.length === 0 ? 'No Manuscripts Yet' : 'No Poems Match'}
            </h3>
            <p className="text-parchment/50 max-w-md mx-auto">
              {savedPoems.length === 0 
                ? 'Forge your first poem to begin your collection.'
                : 'Try adjusting your filters to find what you seek.'
              }
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
