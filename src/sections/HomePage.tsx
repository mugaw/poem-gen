import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Feather, Sparkles, Scroll, BookOpen, ChevronDown } from 'lucide-react';
import { FadeInUp } from '@/components/effects/PageTransition';
import gsap from 'gsap';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

const features = [
  {
    icon: Feather,
    title: 'Forge Verses',
    description: 'Craft unlimited poems with our ancient word-weaving engine',
    action: 'generator'
  },
  {
    icon: Scroll,
    title: 'Save Manuscripts',
    description: 'Preserve your creations in your personal poetic archive',
    action: 'saved'
  },
  {
    icon: BookOpen,
    title: 'Explore Realms',
    description: 'Discover verses forged by fellow poets of the realm',
    action: 'explore'
  },
  {
    icon: Sparkles,
    title: 'Join The Order',
    description: 'Learn the sacred art of medieval poetry craft',
    action: 'about'
  }
];

function AnimatedTitle() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  
  useEffect(() => {
    if (!titleRef.current) return;
    
    const chars = titleRef.current.querySelectorAll('.char');
    
    gsap.fromTo(chars, 
      { 
        opacity: 0, 
        y: 50,
        rotateX: -90
      },
      { 
        opacity: 1, 
        y: 0,
        rotateX: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: 'back.out(1.7)',
        delay: 0.5
      }
    );
    
    // Continuous glow animation
    gsap.to(chars, {
      textShadow: '0 0 30px rgba(212, 175, 55, 0.8), 0 0 60px rgba(212, 175, 55, 0.4)',
      duration: 1.5,
      stagger: {
        each: 0.05,
        repeat: -1,
        yoyo: true
      },
      delay: 1.5
    });
  }, []);

  const title = "The Poet's Forge";
  
  return (
    <h1 
      ref={titleRef}
      className="font-medieval text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-gold text-center perspective-1000"
    >
      {title.split('').map((char, i) => (
        <span 
          key={i} 
          className="char inline-block"
          style={{ 
            textShadow: '0 0 20px rgba(212, 175, 55, 0.5)',
            transformStyle: 'preserve-3d'
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </h1>
  );
}

function FeatureCard({ feature, index, onNavigate }: { 
  feature: typeof features[0]; 
  index: number;
  onNavigate: (page: string) => void;
}) {
  const Icon = feature.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.02 }}
      onClick={() => onNavigate(feature.action)}
      className="group relative p-6 md:p-8 rounded-xl cursor-pointer"
      style={{
        background: 'linear-gradient(135deg, rgba(26, 26, 46, 0.8) 0%, rgba(15, 15, 20, 0.9) 100%)',
        border: '1px solid rgba(212, 175, 55, 0.2)',
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05)'
      }}
    >
      {/* Animated border glow */}
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div 
          className="absolute inset-0 rounded-xl"
          style={{
            background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.3) 0%, transparent 50%, rgba(212, 175, 55, 0.2) 100%)',
            filter: 'blur(1px)'
          }}
        />
      </div>
      
      {/* Corner decorations */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-gold/30 rounded-tl-lg" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-gold/30 rounded-tr-lg" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-gold/30 rounded-bl-lg" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-gold/30 rounded-br-lg" />
      
      {/* Content */}
      <div className="relative z-10">
        <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-gold/20 to-gold/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 border border-gold/20">
          <Icon className="w-7 h-7 text-gold" />
        </div>
        
        <h3 className="font-medieval text-xl text-parchment mb-2 group-hover:text-gold transition-colors duration-300">
          {feature.title}
        </h3>
        
        <p className="text-parchment/60 text-sm leading-relaxed">
          {feature.description}
        </p>
        
        {/* Hover arrow */}
        <motion.div 
          className="mt-4 flex items-center gap-2 text-gold/50 group-hover:text-gold transition-colors"
          initial={{ x: -10, opacity: 0 }}
          whileHover={{ x: 0, opacity: 1 }}
        >
          <span className="text-xs font-medieval tracking-wider">ENTER</span>
          <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
        </motion.div>
      </div>
    </motion.div>
  );
}

export function HomePage({ onNavigate }: HomePageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div ref={containerRef} className="relative min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-20">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y: backgroundY }}
        >
          {/* Subtle parchment texture overlay */}
          <div 
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
              mixBlendMode: 'overlay'
            }}
          />
        </motion.div>

        <motion.div 
          className="relative z-10 text-center max-w-4xl mx-auto"
          style={{ opacity }}
        >
          {/* Decorative top element */}
          <FadeInUp delay={0.2}>
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/50" />
              <Sparkles className="w-6 h-6 text-gold/60" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/50" />
            </div>
          </FadeInUp>

          {/* Main Title */}
          <AnimatedTitle />

          {/* Subtitle */}
          <FadeInUp delay={1.2}>
            <p className="mt-6 text-lg md:text-xl text-parchment/70 font-body italic">
              Where ancient words meet modern magic
            </p>
          </FadeInUp>

          {/* CTA Button */}
          <FadeInUp delay={1.5}>
            <motion.button
              onClick={() => onNavigate('generator')}
              className="mt-10 relative group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="absolute inset-0 bg-gold/20 blur-xl rounded-full group-hover:bg-gold/30 transition-colors duration-300" />
              <div className="relative px-10 py-4 bg-gradient-to-r from-gold via-gold-light to-gold text-midnight font-medieval text-lg tracking-widest uppercase rounded-sm overflow-hidden">
                <span className="relative z-10">Forge a Poem</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </div>
            </motion.button>
          </FadeInUp>

          {/* Scroll indicator */}
          <FadeInUp delay={2}>
            <motion.div 
              className="mt-20 flex flex-col items-center gap-2 text-parchment/40"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="text-xs font-medieval tracking-widest">DISCOVER MORE</span>
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          </FadeInUp>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 mb-4"
            >
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/50" />
              <span className="text-gold/60 font-medieval text-sm tracking-widest">THE FORGE AWAITS</span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/50" />
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-medieval text-3xl md:text-4xl text-parchment mb-4"
            >
              Enter the Realms of Verse
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-parchment/60 max-w-xl mx-auto"
            >
              Each path leads to a different chamber of poetic wonder. 
              Choose your destiny, noble wordsmith.
            </motion.p>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <FeatureCard 
                key={feature.title} 
                feature={feature} 
                index={index}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="text-6xl text-gold/20 font-calligraphy mb-4">&ldquo;</div>
            <blockquote className="font-body text-xl md:text-2xl text-parchment/80 italic leading-relaxed">
              Poetry is the breath and finer spirit of all knowledge; 
              it is the impassioned expression which is in the countenance of all Science.
            </blockquote>
            <cite className="block mt-6 text-gold/60 font-medieval not-italic">
              — William Wordsworth
            </cite>
            <div className="text-6xl text-gold/20 font-calligraphy mt-4 rotate-180">&rdquo;</div>
          </motion.div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="relative py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 md:p-12 rounded-2xl"
            style={{
              background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(26, 26, 46, 0.8) 100%)',
              border: '1px solid rgba(212, 175, 55, 0.2)'
            }}
          >
            <h3 className="font-medieval text-2xl md:text-3xl text-gold mb-4">
              Begin Your Journey
            </h3>
            <p className="text-parchment/60 mb-8">
              The forge is hot, the words await. What verses will you craft today?
            </p>
            <motion.button
              onClick={() => onNavigate('generator')}
              className="px-8 py-3 bg-gold text-midnight font-medieval tracking-wider rounded-sm hover:bg-gold-light transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Forging
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
