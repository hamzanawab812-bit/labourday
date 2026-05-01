import React, { useState, useRef } from 'react';
import { 
  motion, 
  AnimatePresence, 
  useScroll, 
  useTransform 
} from 'motion/react';
import { 
  HardHat, 
  Briefcase, 
  Hammer, 
  Settings, 
  Heart, 
  Rocket, 
  Quote, 
  ChevronDown, 
  Send,
  Building2,
  Globe,
  Smile
} from 'lucide-react';

// --- Background Components ---
const BackgroundGlow = () => (
  <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-900/20 blur-[120px]" />
    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-900/20 blur-[120px]" />
    <div className="absolute top-[30%] right-[10%] w-[30%] h-[30%] rounded-full bg-indigo-900/10 blur-[100px]" />
  </div>
);

// --- Section Components ---

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.7], [1, 0.9]);

  const scrollToNext = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={containerRef} className="relative h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      <motion.div style={{ opacity, scale }} className="z-10 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-purple-400 text-sm font-medium mb-8"
        >
          <Globe size={14} /> International Workers' Day 2026
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500"
        >
          Welcome to Our Website 🌐
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Celebrating Hard Work, Dedication & Success. Honoring the spirit that builds civilizations.
        </motion.p>
        
        <motion.button
          onClick={scrollToNext}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-10 py-5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl font-bold text-lg shadow-2xl shadow-purple-900/40 hover:shadow-purple-700/60 transition-all flex items-center gap-3 mx-auto"
        >
          Visit Our Website
        </motion.button>
      </motion.div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 cursor-pointer"
        onClick={scrollToNext}
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

const AboutSection = () => {
  const cards = [
    { icon: <Building2 className="text-blue-400" />, title: "Infrastructure", desc: "Workers lay the foundation of our cities, from transport to shelter." },
    { icon: <Briefcase className="text-purple-400" />, title: "Economy", desc: "Labor is the engine driving global markets and local prosperity." },
    { icon: <Settings className="text-emerald-400" />, title: "Innovation", desc: "Craftsmanship and technical skill propel modern technological advancement." },
    { icon: <Hammer className="text-orange-400" />, title: "Dedication", desc: "The persistent effort of millions creates the products we use daily." }
  ];

  return (
    <section id="about" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-block p-3 bg-purple-500/10 rounded-2xl mb-4"
        >
          <HardHat size={32} className="text-purple-500" />
        </motion.div>
        <h2 className="text-4xl md:text-5xl font-bold mb-6">About Labour 💼</h2>
        <p className="text-gray-400 max-w-3xl mx-auto text-lg">
          Labor is the backbone of society. Every skyscraper, every bridge, and every piece of technology 
          we rely on is the result of tireless dedication. Workers don't just build structures; 
          they build our shared future and economy.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card p-10 hover:border-white/40 transition-colors group"
          >
            <div className="mb-6 p-4 bg-white/5 rounded-2xl w-fit group-hover:scale-110 transition-transform">
              {card.icon}
            </div>
            <h3 className="text-xl font-bold mb-4">{card.title}</h3>
            <p className="text-gray-500 leading-relaxed italic">{card.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const SuccessStory = () => {
  return (
    <section className="py-32 px-6 relative">
      <div className="max-w-5xl mx-auto glass-card p-12 md:p-20 relative overflow-hidden">
        {/* Subtle Background Icon */}
        <Rocket className="absolute -right-20 -bottom-20 text-white/5 rotate-[-15deg]" size={400} />
        
        <div className="relative z-10 grid lg:grid-cols-[1fr_auto_1.2fr] gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-rose-500 font-bold mb-4 uppercase tracking-[0.2em] text-sm">
               Real History
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Inspiring Journey 🚀</h2>
            <div className="w-20 h-1.5 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" />
          </div>
          
          <div className="hidden lg:block w-px h-64 bg-white/10" />

          <div className="space-y-8">
            <p className="text-xl text-gray-300 leading-relaxed font-light">
              A young worker started life with very limited resources and worked small jobs. 
              He faced poverty and struggles but never gave up. Through hard work, dedication, 
              and learning skills, he built a successful career and later helped thousands of people in need. 
              His journey proves that hard work and patience can change life completely.
            </p>
            
            <div className="bg-white/5 p-8 rounded-3xl border-l-4 border-rose-500 relative">
              <Quote className="absolute -top-4 -left-4 text-rose-500 fill-rose-500 opacity-20" size={48} />
              <p className="text-2xl font-bold italic bg-clip-text text-transparent bg-gradient-to-r from-rose-400 to-orange-400">
                "Hard work and kindness can change the world ❤️"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const InteractiveSection = () => {
  const [messages, setMessages] = useState<{ id: number; text: string; date: string }[]>([]);
  const [input, setInput] = useState('');

  const handlePost = () => {
    if (!input.trim()) return;
    const newMessage = {
      id: Date.now(),
      text: input,
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages([newMessage, ...messages]);
    setInput('');
  };

  return (
    <section className="py-32 px-6 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">Community Voices 🤝</h2>
        <p className="text-gray-400">Share your thoughts or a simple message of appreciation for workers.</p>
      </div>

      <div className="glass-card p-2 mb-12 flex items-center pr-4">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Write something about Labour..."
          className="flex-1 bg-transparent px-8 py-6 outline-none text-lg placeholder:text-gray-600"
          onKeyDown={(e) => e.key === 'Enter' && handlePost()}
        />
        <button 
          onClick={handlePost}
          className="p-4 bg-purple-600 hover:bg-purple-500 transition-colors rounded-2xl flex items-center justify-center group"
        >
          <Send size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>

      <div className="space-y-6">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, x: -20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-card p-8 flex gap-6 items-start border-white/5"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center shrink-0">
                <Smile className="text-white" />
              </div>
              <div>
                <p className="text-lg text-gray-200 mb-2">{msg.text}</p>
                <span className="text-xs text-gray-500 uppercase tracking-widest">{msg.date} • Shared moments</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {messages.length === 0 && (
          <div className="text-center py-20 text-gray-600 italic border-2 border-dashed border-white/10 rounded-[3rem]">
            No messages yet. Be the first to post!
          </div>
        )}
      </div>
    </section>
  );
};

// --- Footer ---
const Footer = () => (
  <footer className="py-20 border-t border-white/10 bg-black/40 backdrop-blur-sm px-6">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center gap-2">
        <Heart className="text-rose-500 fill-rose-500" size={20} />
        <span className="text-gray-300 font-medium">Made with ❤️ to honor workers on Labour Day</span>
      </div>
      <div className="flex gap-8 text-gray-500 text-sm">
        <a href="#" className="hover:text-white transition-colors">Privacy</a>
        <a href="#" className="hover:text-white transition-colors">Terms</a>
        <a href="#" className="hover:text-white transition-colors">Contact</a>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <BackgroundGlow />
      <Hero />
      <AboutSection />
      <SuccessStory />
      <InteractiveSection />
      <Footer />
    </div>
  );
}
