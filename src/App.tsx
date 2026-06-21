import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  UtensilsCrossed, 
  Sparkles, 
  MessageSquare, 
  MapPin,  
  Phone, 
  Facebook, 
  Instagram, 
  Utensils 
} from 'lucide-react';

// Import our cohesive views
import HomeView from './components/HomeView';
import MenuView from './components/MenuView';
import AboutView from './components/AboutView';
import ReviewsView from './components/ReviewsView';
import ContactView from './components/ContactView';

type Tab = 'home' | 'menu' | 'about' | 'reviews' | 'contact';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');

  // Smooth scroll to top when changing tabs
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeTab]);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'menu', label: 'Menu', icon: UtensilsCrossed },
    { id: 'about', label: 'Vibe', icon: Sparkles },
    { id: 'reviews', label: 'Reviews', icon: MessageSquare },
    { id: 'contact', label: 'Visit', icon: MapPin },
  ] as const;

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView onNavigate={(tab) => setActiveTab(tab as Tab)} />;
      case 'menu':
        return <MenuView />;
      case 'about':
        return <AboutView />;
      case 'reviews':
        return <ReviewsView />;
      case 'contact':
        return <ContactView />;
      default:
        return <HomeView onNavigate={(tab) => setActiveTab(tab as Tab)} />;
    }
  };

  return (
    <div className="min-h-screen bg-brand-paper text-brand-dark flex flex-col font-sans antialiased selection:bg-brand-orange/15 selection:text-brand-orange pb-20 md:pb-0">
      
      {/* Sticky Premium Header Bar */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-black/5 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          
          {/* Logo & Brand text */}
          <button 
            id="header-brand-logo"
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            <div className="w-10 h-10 bg-brand-orange rounded-full flex items-center justify-center text-white font-black text-xl shadow-md group-hover:scale-105 transition-transform">
              T
            </div>
            <div>
              <span className="text-2xl font-black tracking-tighter uppercase text-brand-dark block leading-none">
                Twins Cafe
              </span>
              <span className="text-[10px] text-brand-orange font-bold tracking-widest block font-sans uppercase">
                &amp; Restaurant
              </span>
            </div>
          </button>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden md:flex gap-6">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  id={`desktop-nav-${item.id}`}
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`font-display font-black text-xs uppercase tracking-widest transition-all duration-300 relative cursor-pointer py-2 px-1 ${
                    isActive 
                      ? 'text-brand-orange opacity-100' 
                      : 'text-brand-dark opacity-60 hover:opacity-100'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.div 
                      layoutId="desktopActiveTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-orange"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Quick Call Action button (Header) */}
          <div className="flex items-center gap-4">
            <div className="hidden lg:block text-right leading-none">
              <div className="text-[10px] uppercase font-bold text-brand-orange tracking-widest font-display">Durgapur, India</div>
              <div className="text-[11px] font-sans font-bold uppercase text-neutral-500 mt-0.5">City Center</div>
            </div>
            <a
              id="header-phone-call"
              href="tel:+919876543210"
              className="bg-black hover:bg-brand-orange text-white font-display font-black text-xs uppercase tracking-widest px-6 py-3 transition-colors duration-300 shadow-sm active:scale-95"
            >
              Call Twins
            </a>
          </div>

        </div>
      </header>

      {/* Main Content Area with elegant animations */}
      <main className="flex-grow w-full relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="w-full flex flex-col items-center"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Section */}
      <footer className="bg-neutral-950 text-neutral-400 py-12 px-5 border-t border-neutral-900 mt-auto select-none">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center md:items-start justify-between gap-8 text-center md:text-left">
          
          <div className="max-w-xs flex flex-col items-center md:items-start">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-brand-orange rounded-full flex items-center justify-center text-white font-black">
                T
              </div>
              <span className="font-display font-black text-white text-base tracking-tight uppercase">Twins Cafe</span>
            </div>
            <p className="text-xs text-neutral-500 font-sans leading-relaxed">
              We serve delightful culinary experiences with warm cozy lighting in the heart of Durgapur. Completely pocket-friendly veg and non-veg options.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start gap-2 text-xs">
            <h4 className="font-display font-black text-white uppercase tracking-widest text-[10px] mb-1 opacity-70">Our Pillars</h4>
            <span className="font-sans font-medium text-neutral-400">🍲 Fresh Premium Ingredients</span>
            <span className="font-sans font-medium text-neutral-400">💵 Delightfully Pocket-Friendly</span>
            <span className="font-sans font-medium text-neutral-400">🪵 Modern Woody &amp; Warm Lighting</span>
          </div>

          <div className="flex flex-col items-center md:items-end gap-3.5">
            <h4 className="font-display font-black text-white uppercase tracking-widest text-[10px] opacity-70">Join Twin Vibe</h4>
            {/* Footer Facebook & Instagram anchors styled beautifully as requested */}
            <div className="flex gap-3">
              <a 
                id="footer-facebook-link"
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 bg-neutral-900 hover:bg-brand-orange rounded-none flex items-center justify-center text-neutral-300 hover:text-white transition-all duration-300 border border-neutral-800"
                title="Follow Twins Cafe on Facebook"
              >
                <Facebook className="w-4.5 h-4.5" />
              </a>
              <a 
                id="footer-instagram-link"
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 bg-neutral-900 hover:bg-brand-orange rounded-none flex items-center justify-center text-neutral-300 hover:text-white transition-all duration-300 border border-neutral-800"
                title="Follow Twins Cafe on Instagram"
              >
                <Instagram className="w-4.5 h-4.5" />
              </a>
            </div>
            <p className="text-[10px] font-mono text-neutral-600 mt-1">Durgapur, India</p>
          </div>

        </div>

        <div className="max-w-5xl mx-auto border-t border-neutral-900/50 mt-10 pt-6 text-center text-[10px] text-neutral-600 font-sans">
          &copy; {new Date().getFullYear()} Twins Cafe &amp; Restaurant. Crafted for supreme flavor. All Rights Reserved.
        </div>
      </footer>

      {/* Sticky Mobile Bottom Navigation Menu - Pure Native Vibe */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-black/5 px-4 py-2.5 flex items-center justify-around shadow-[0_-5px_20px_rgba(0,0,0,0.02)]">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;
          return (
            <button
              id={`mobile-nav-${item.id}`}
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="flex flex-col items-center justify-center relative py-1 px-3 cursor-pointer select-none"
            >
              {/* Highlight Backdrop */}
              <AnimatePresence>
                {isActive && (
                  <motion.span
                    layoutId="mobileActiveTab"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute inset-0 bg-brand-orange/10 rounded-lg -z-10"
                  />
                )}
              </AnimatePresence>
              
              <Icon 
                className={`w-4.5 h-4.5 transition-all duration-300 ${
                  isActive ? 'text-brand-orange scale-110 stroke-[2.5]' : 'text-neutral-400'
                }`} 
              />
              <span className={`text-[9px] font-display font-black uppercase tracking-widest mt-1 transition-colors duration-300 ${
                isActive ? 'text-brand-orange' : 'text-neutral-400'
              }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

    </div>
  );
}
