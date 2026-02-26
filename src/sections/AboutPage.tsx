import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  Users, 
  Scroll, 
  Feather, 
  Sparkles, 
  Crown,
  BookOpen,
  Flame,
  Star,
  ChevronRight
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const timelineEvents = [
  {
    year: 'The Beginning',
    title: 'The First Word',
    description: 'In the age of shadows, when words were scarce and magic was fading, a lone scribe discovered the ancient art of verse-forging.',
    icon: Flame
  },
  {
    year: 'Age of Ink',
    title: 'The Order Forms',
    description: 'Poets from across the realm gathered, bound by oath to preserve the sacred craft of poetry. The Order of the Quill was born.',
    icon: Scroll
  },
  {
    year: 'Golden Era',
    title: 'The Great Renaissance',
    description: 'Verses flowed like rivers, inspiring kings and commoners alike. The Forge burned bright with creativity unbound.',
    icon: Crown
  },
  {
    year: 'Modern Age',
    title: 'The Digital Awakening',
    description: 'Ancient wisdom meets modern magic. The Poet&apos;s Forge now stands as a bridge between worlds, welcoming all who seek the beauty of words.',
    icon: Sparkles
  }
];

const values = [
  {
    icon: Feather,
    title: 'Creativity Unbound',
    description: 'We believe every soul holds verses waiting to be born. Our forge exists to awaken the poet within.'
  },
  {
    icon: BookOpen,
    title: 'Ancient Wisdom',
    description: 'Drawing from centuries of poetic tradition, we honor the masters while forging new paths.'
  },
  {
    icon: Star,
    title: 'Infinite Possibilities',
    description: 'With endless combinations of words and forms, no two poems need ever be the same.'
  },
  {
    icon: Users,
    title: 'Community of Bards',
    description: 'Poets thrive together. Share, inspire, and grow within our fellowship of wordsmiths.'
  }
];

function TimelineItem({ event, index }: { event: typeof timelineEvents[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const Icon = event.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.2 }}
      className={`relative flex items-center gap-8 ${
        index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
      }`}
    >
      {/* Content */}
      <div className={`flex-1 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="inline-block"
        >
          <span className="text-gold/60 font-calligraphy text-2xl">{event.year}</span>
          <h3 className="font-medieval text-2xl text-gold mt-2">{event.title}</h3>
          <p className="text-parchment/60 mt-3 max-w-md leading-relaxed">
            {event.description}
          </p>
        </motion.div>
      </div>

      {/* Center icon */}
      <div className="relative flex-shrink-0">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold/20 to-gold/5 border-2 border-gold/30 flex items-center justify-center">
          <Icon className="w-7 h-7 text-gold" />
        </div>
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-full bg-gold/20 blur-xl opacity-50" />
      </div>

      {/* Spacer for alternating layout */}
      <div className="flex-1" />
    </motion.div>
  );
}

function ValueCard({ value, index }: { value: typeof values[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const Icon = value.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group relative p-6 rounded-xl"
      style={{
        background: 'linear-gradient(135deg, rgba(26, 26, 46, 0.8) 0%, rgba(15, 15, 20, 0.9) 100%)',
        border: '1px solid rgba(212, 175, 55, 0.15)'
      }}
    >
      {/* Hover glow */}
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div 
          className="absolute inset-0 rounded-xl"
          style={{
            background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.08) 0%, transparent 50%)'
          }}
        />
      </div>

      <div className="relative">
        <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
          <Icon className="w-6 h-6 text-gold" />
        </div>
        
        <h3 className="font-medieval text-lg text-parchment mb-2 group-hover:text-gold transition-colors">
          {value.title}
        </h3>
        
        <p className="text-parchment/60 text-sm leading-relaxed">
          {value.description}
        </p>
      </div>
    </motion.div>
  );
}

export function AboutPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!titleRef.current) return;

    const chars = titleRef.current.querySelectorAll('.char');
    
    gsap.fromTo(chars,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.03,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  const title = 'The Order of the Quill';

  return (
    <div className="min-h-screen pt-24 pb-12">
      {/* Hero Section */}
      <section ref={heroRef} className="relative px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Decorative top */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-4 mb-8"
          >
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-gold/50" />
            <Users className="w-8 h-8 text-gold/60" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-gold/50" />
          </motion.div>

          {/* Title with character animation */}
          <h1 
            ref={titleRef}
            className="font-medieval text-4xl md:text-5xl lg:text-6xl text-gold mb-6"
          >
            {title.split('').map((char, i) => (
              <span key={i} className="char inline-block">
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-lg md:text-xl text-parchment/70 max-w-2xl mx-auto leading-relaxed"
          >
            We are the keepers of the ancient flame, the guardians of verse, 
            and the weavers of words that touch the soul.
          </motion.p>
        </div>
      </section>

      {/* Story Section with Drop Cap */}
      <section className="px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="prose prose-invert max-w-none"
          >
            <p className="font-body text-lg text-parchment/80 leading-relaxed drop-cap">
              Long ago, in the misty valleys of forgotten time, there existed a sacred brotherhood 
              of poets who possessed the power to shape reality through verse. They were known as 
              the Order of the Quill, and their words could move mountains, heal wounds, and stir 
              the deepest emotions of the human heart.
            </p>
            <p className="font-body text-lg text-parchment/80 leading-relaxed mt-4">
              The Order&apos;s greatest creation was the Poet&apos;s Forge—a mystical chamber where 
              the raw materials of language were heated in the fires of imagination and hammered 
              into shapes of beauty and meaning. Here, ordinary words became extraordinary poetry, 
              and the mundane transformed into the magical.
            </p>
            <p className="font-body text-lg text-parchment/80 leading-relaxed mt-4">
              Today, the Forge lives on in digital form, welcoming all who seek to discover the 
              poet within. Whether you are a seasoned bard or a curious novice, the ancient art 
              of verse-forging awaits your touch.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Ornate Divider */}
      <div className="flex items-center justify-center gap-4 py-8">
        <div className="h-px w-32 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <Sparkles className="w-5 h-5 text-gold/40" />
        <div className="h-px w-32 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </div>

      {/* Timeline Section */}
      <section className="px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-medieval text-3xl text-gold mb-4">Our Journey Through Time</h2>
            <p className="text-parchment/60">The evolution of the Poet&apos;s Forge across the ages</p>
          </motion.div>

          {/* Timeline */}
          <div className="relative space-y-16">
            {/* Center line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold/50 via-gold/20 to-transparent transform -translate-x-1/2 hidden md:block" />
            
            {timelineEvents.map((event, index) => (
              <TimelineItem key={event.title} event={event} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Ornate Divider */}
      <div className="flex items-center justify-center gap-4 py-8">
        <div className="h-px w-32 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <Crown className="w-5 h-5 text-gold/40" />
        <div className="h-px w-32 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </div>

      {/* Values Section */}
      <section className="px-4 py-16">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-medieval text-3xl text-gold mb-4">Our Sacred Tenets</h2>
            <p className="text-parchment/60">The principles that guide our Order</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <ValueCard key={value.title} value={value} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div 
            className="p-8 md:p-12 rounded-2xl relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(26, 26, 46, 0.8) 100%)',
              border: '1px solid rgba(212, 175, 55, 0.2)'
            }}
          >
            {/* Background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-gold/10 rounded-full blur-3xl" />
            
            <div className="relative">
              <Sparkles className="w-10 h-10 text-gold mx-auto mb-4" />
              <h3 className="font-medieval text-2xl md:text-3xl text-gold mb-4">
                Join the Order
              </h3>
              <p className="text-parchment/70 mb-8 max-w-md mx-auto">
                The Forge awaits your touch. Step into the realm of endless poetry 
                and discover the magic of words.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-8 py-3 bg-gold text-midnight font-medieval tracking-wider rounded-sm hover:bg-gold-light transition-colors"
              >
                <span>Begin Your Journey</span>
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
