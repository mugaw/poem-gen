import { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Navbar } from '@/components/navigation/Navbar';
import { FloatingEmbersBackground, CSSFloatingEmbers } from '@/components/effects/FloatingEmbers';
import { HomePage } from '@/sections/HomePage';
import { GeneratorPage } from '@/sections/GeneratorPage';
import { SavedPage } from '@/sections/SavedPage';
import { ExplorePage } from '@/sections/ExplorePage';
import { AboutPage } from '@/sections/AboutPage';
import { useSavedPoems } from '@/hooks/useSavedPoems';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';

// Page transition variants
const pageVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94] as const
    }
  },
  exit: { 
    opacity: 0, 
    y: -20,
    transition: {
      duration: 0.3,
      ease: 'easeInOut' as const
    }
  }
};

// Check if device is mobile
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return isMobile;
}

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const isMobile = useIsMobile();
  
  const {
    savedPoems,
    savePoem,
    deletePoem,
    toggleFavorite
  } = useSavedPoems();

  const handleSavePoem = (poem: any) => {
    savePoem(poem);
    toast.success('Poem saved to your manuscripts!', {
      description: `"${poem.title}" has been preserved.`,
      icon: '📜',
    });
  };

  const handleDeletePoem = (id: string) => {
    deletePoem(id);
    toast.success('Poem removed from collection');
  };

  const handleToggleFavorite = (id: string) => {
    toggleFavorite(id);
    const poem = savedPoems.find(p => p.id === id);
    if (poem) {
      toast(poem.isFavorite ? 'Removed from favorites' : 'Added to favorites', {
        icon: poem.isFavorite ? '💔' : '❤️',
      });
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'generator':
        return (
          <GeneratorPage 
            onSavePoem={handleSavePoem}
            savedPoems={savedPoems}
          />
        );
      case 'saved':
        return (
          <SavedPage 
            savedPoems={savedPoems}
            onDelete={handleDeletePoem}
            onToggleFavorite={handleToggleFavorite}
          />
        );
      case 'explore':
        return <ExplorePage />;
      case 'about':
        return <AboutPage />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  return (
    <div className="relative min-h-screen">
      {/* Background */}
      {isMobile ? <CSSFloatingEmbers /> : <FloatingEmbersBackground />}
      
      {/* Navigation */}
      <Navbar currentPage={currentPage} onPageChange={setCurrentPage} />
      
      {/* Main Content */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-8 px-4 border-t border-gold/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
                <span className="text-midnight font-medieval text-xs">PF</span>
              </div>
              <span className="font-medieval text-gold text-sm">The Poet&apos;s Forge</span>
            </div>
            
            <nav className="flex items-center gap-6">
              {[
                { id: 'home', label: 'Home' },
                { id: 'generator', label: 'Forge' },
                { id: 'saved', label: 'Manuscripts' },
                { id: 'explore', label: 'Explore' },
                { id: 'about', label: 'About' }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`text-sm transition-colors ${
                    currentPage === item.id 
                      ? 'text-gold' 
                      : 'text-parchment/50 hover:text-parchment'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            
            <p className="text-parchment/40 text-xs">
              Where words become magic
            </p>
          </div>
        </div>
      </footer>

      {/* Toast notifications */}
      <Toaster 
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'linear-gradient(135deg, #1a1a2e 0%, #0f0f14 100%)',
            border: '1px solid rgba(212, 175, 55, 0.3)',
            color: '#f5e6c8',
          },
        }}
      />
    </div>
  );
}

export default App;
