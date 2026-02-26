import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  Heart, 
  Copy, 
  Check,
  Filter,
  Sparkles,
  Flame,
  Loader2
} from 'lucide-react';
import { createPoem, allMoods, moodInfo, type Mood } from '@/lib/poetry';
import type { Poem } from '@/lib/poetry';

// Generate sample public poems
function generatePublicPoems(count: number, startIndex: number): Poem[] {
  const poems: Poem[] = [];
  const moods: Mood[] = ['love', 'war', 'nature', 'darkness', 'hope', 'honor', 'fantasy'];
  const styles = ['haiku', 'couplets', 'sonnet', 'freeverse'];
  const authors = [
    'Seraphina the Wise', 'Thorne Blackwood', 'Elowen Moonwhisper', 
    'Grimwald Ironheart', 'Celestia Starweaver', 'Barnaby Quill',
    'Isolde Nightshade', 'Aldric Stormborn', 'Melisandre Flame',
    'Orion Darkstar', 'Lyra Sunsong', 'Gareth Stonefist'
  ];
  
  for (let i = 0; i < count; i++) {
    const mood = moods[Math.floor(Math.random() * moods.length)];
    const style = styles[Math.floor(Math.random() * styles.length)];
    const poem = createPoem(mood, style);
    poem.id = `public_${startIndex + i}`;
    poem.author = authors[Math.floor(Math.random() * authors.length)];
    poem.createdAt = Date.now() - Math.floor(Math.random() * 30 * 24 * 60 * 60 * 1000); // Random date within last 30 days
    poems.push(poem);
  }
  
  return poems;
}

function PublicPoemCard({ 
  poem, 
  index 
}: { 
  poem: Poem; 
  index: number;
}) {
  const [isLiked, setIsLiked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showFull, setShowFull] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(`${poem.title}\n\n${poem.content}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = poem.content.split('\n');
  const previewLines = lines.slice(0, 4);
  const hasMore = lines.length > 4;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: (index % 10) * 0.05 }}
      className="group relative"
    >
      <div 
        className="relative p-6 rounded-xl overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(26, 26, 46, 0.9) 0%, rgba(15, 15, 20, 0.95) 100%)',
          border: '1px solid rgba(212, 175, 55, 0.15)',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)'
        }}
      >
        {/* Glow effect on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div 
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.05) 0%, transparent 50%, rgba(212, 175, 55, 0.03) 100%)'
            }}
          />
        </div>

        {/* Header */}
        <div className="relative flex items-start justify-between mb-4">
          <div>
            <h3 className="font-medieval text-lg text-gold mb-1 group-hover:text-gold-light transition-colors">
              {poem.title}
            </h3>
            <div className="flex items-center gap-2 text-xs">
              <span 
                className="px-2 py-0.5 rounded-full"
                style={{ 
                  backgroundColor: `${moodInfo[poem.mood].color}15`,
                  color: moodInfo[poem.mood].color 
                }}
              >
                {moodInfo[poem.mood].name}
              </span>
              <span className="text-parchment/40">•</span>
              <span className="text-parchment/50">{poem.author}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-1">
            <motion.button
              onClick={() => setIsLiked(!isLiked)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`p-2 rounded-full transition-colors ${
                isLiked 
                  ? 'text-red-400 bg-red-500/10' 
                  : 'text-parchment/30 hover:text-red-400 hover:bg-red-500/10'
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
            </motion.button>
          </div>
        </div>

        {/* Content */}
        <div className="relative mb-4">
          <pre className="font-body text-parchment/80 text-sm leading-relaxed whitespace-pre-wrap">
            {showFull ? poem.content : previewLines.join('\n')}
            {!showFull && hasMore && (
              <span className="text-parchment/40">...</span>
            )}
          </pre>
          
          {hasMore && (
            <button
              onClick={() => setShowFull(!showFull)}
              className="mt-2 text-xs text-gold/60 hover:text-gold transition-colors"
            >
              {showFull ? 'Show less' : 'Read more'}
            </button>
          )}
        </div>

        {/* Footer */}
        <div className="relative flex items-center justify-between pt-4 border-t border-gold/10">
          <span className="text-xs text-parchment/40">
            {new Date(poem.createdAt).toLocaleDateString()}
          </span>
          
          <motion.button
            onClick={handleCopy}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-gold/5 hover:bg-gold/10 text-parchment/60 hover:text-gold text-xs transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-green-400" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Copy</span>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export function ExplorePage() {
  const [poems, setPoems] = useState<Poem[]>([]);
  const [filterMood, setFilterMood] = useState<Mood | 'all'>('all');
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  // Initial load
  useEffect(() => {
    setPoems(generatePublicPoems(12, 0));
  }, []);

  // Load more poems
  const loadMore = useCallback(() => {
    if (isLoading || !hasMore) return;
    
    setIsLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      const newPoems = generatePublicPoems(8, poems.length);
      setPoems(prev => [...prev, ...newPoems]);
      setIsLoading(false);
      
      // Stop after 100 poems for demo
      if (poems.length >= 100) {
        setHasMore(false);
      }
    }, 800);
  }, [poems.length, isLoading, hasMore]);

  // Intersection observer for infinite scroll
  useEffect(() => {
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );

    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current);
    }

    return () => observerRef.current?.disconnect();
  }, [loadMore, hasMore, isLoading]);

  const filteredPoems = filterMood === 'all' 
    ? poems 
    : poems.filter(p => p.mood === filterMood);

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
            <BookOpen className="w-6 h-6 text-gold" />
            <h1 className="font-medieval text-3xl md:text-4xl text-gold">
              Explore the Realm
            </h1>
            <BookOpen className="w-6 h-6 text-gold" />
          </div>
          <p className="text-parchment/60 max-w-xl mx-auto">
            Discover verses forged by poets from across the kingdom. 
            Each poem a window into another soul.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/20">
              <Filter className="w-4 h-4 text-gold" />
              <span className="text-sm text-parchment">Filter:</span>
            </div>
            
            <button
              onClick={() => setFilterMood('all')}
              className={`px-4 py-2 rounded-full text-sm font-medieval transition-all ${
                filterMood === 'all'
                  ? 'bg-gold text-midnight'
                  : 'bg-gold/10 text-parchment/70 hover:bg-gold/20 border border-gold/20'
              }`}
            >
              All Muses
            </button>
            
            {allMoods.map(mood => (
              <button
                key={mood}
                onClick={() => setFilterMood(mood)}
                className={`px-4 py-2 rounded-full text-sm font-medieval transition-all ${
                  filterMood === mood
                    ? 'text-midnight'
                    : 'text-parchment/70 hover:bg-opacity-20 border border-gold/20'
                }`}
                style={{
                  backgroundColor: filterMood === mood 
                    ? moodInfo[mood].color 
                    : `${moodInfo[mood].color}15`,
                  borderColor: filterMood === mood 
                    ? moodInfo[mood].color 
                    : `${moodInfo[mood].color}30`
                }}
              >
                {moodInfo[mood].name}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-8"
        >
          <span className="text-parchment/50 text-sm">
            Showing <strong className="text-gold">{filteredPoems.length}</strong> verses
          </span>
        </motion.div>

        {/* Poems Grid - Masonry-like */}
        <div className="columns-1 md:columns-2 gap-6 space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredPoems.map((poem, index) => (
              <div key={poem.id} className="break-inside-avoid">
                <PublicPoemCard poem={poem} index={index} />
              </div>
            ))}
          </AnimatePresence>
        </div>

        {/* Load More Trigger */}
        {hasMore && filterMood === 'all' && (
          <div 
            ref={loadMoreRef}
            className="flex items-center justify-center py-12"
          >
            {isLoading ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-3 text-parchment/50"
              >
                <Loader2 className="w-5 h-5 animate-spin" />
                <span className="font-medieval">Summoning more verses...</span>
              </motion.div>
            ) : (
              <div className="h-10" /> // Spacer for observer
            )}
          </div>
        )}

        {/* End of content */}
        {!hasMore && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="flex items-center justify-center gap-3 text-parchment/40">
              <Sparkles className="w-5 h-5" />
              <span className="font-medieval">You have reached the end of the archives</span>
              <Sparkles className="w-5 h-5" />
            </div>
          </motion.div>
        )}

        {/* Empty state */}
        {filteredPoems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-20 h-20 rounded-full bg-gold/5 flex items-center justify-center mx-auto mb-6">
              <Flame className="w-8 h-8 text-gold/30" />
            </div>
            <h3 className="font-medieval text-xl text-parchment mb-2">
              No Verses Found
            </h3>
            <p className="text-parchment/50">
              No poems match this muse yet. Try another filter.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
