import { motion } from 'motion/react';
import { Star, ArrowRight, Phone, Clock, MapPin, Heart } from 'lucide-react';
import { MENU_ITEMS, IMAGES } from '../data';
import { MenuItem } from '../types';

interface HomeViewProps {
  onNavigate: (tab: string) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  // Grab the featured items or specifically Chicken Lollipop, Biryani, Cold Coffee
  const favorites = MENU_ITEMS.filter(it => it.isFeatured);

  return (
    <div className="flex flex-col w-full pb-8">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full h-[85vh] md:h-[78vh] flex items-end justify-start overflow-hidden"
      >
        {/* Background Image with Rich Shadow Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.hero} 
            alt="Twins Cafe delicious dishes" 
            className="w-full h-full object-cover scale-105 filter brightness-50 hover:scale-110 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/30" />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 w-full max-w-3xl px-6 md:px-12 pb-12 text-left flex flex-col justify-end">
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-2 mb-4 bg-brand-orange/20 w-fit px-3 py-1 border border-brand-orange/30 backdrop-blur-md"
          >
            <span className="text-amber-400 font-bold text-xs">★★★★★</span>
            <span className="text-[10px] sm:text-xs font-black text-white uppercase font-display tracking-widest">
              4.4 (310 Google Reviews)
            </span>
          </motion.div>

          {/* Headline - Extremely bold and massive per theme design */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="font-sans font-black text-5xl sm:text-7xl md:text-8xl lg:text-[100px] leading-[0.88] text-white tracking-tighter mb-5 italic uppercase"
          >
            Savor<br />The Vibe.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-stone-300 text-sm sm:text-base md:text-lg max-w-lg leading-relaxed mb-8 opacity-90 font-medium"
          >
            Twins Cafe & Restaurant is Durgapur's favorite cozy hangout spot. Delicious veg & non-veg meals cooked fresh daily at amazingly pocket-friendly prices.
          </motion.p>

          {/* Actions - Thick rectangular buttons from theme design */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <button 
              id="hero-view-menu"
              onClick={() => onNavigate('menu')}
              className="bg-brand-orange text-white px-8 py-4 font-display font-black text-sm uppercase tracking-widest transition-all duration-300 active:scale-95 shadow-xl shadow-brand-orange/30 cursor-pointer border border-brand-orange hover:bg-white hover:text-black hover:border-white"
            >
              View Full Menu
            </button>
            <a 
              id="hero-call-now"
              href="tel:+919876543210" 
              className="border-2 border-white text-white px-8 py-3.5 font-display font-black text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-colors duration-300 active:scale-95 text-center flex items-center justify-center"
            >
              Call to Order
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Quick Status Bar */}
      <div className="w-full max-w-6xl mx-auto px-6 py-4 -mt-4 relative z-20">
        <div className="bg-brand-cream border border-black/5 p-5 grid grid-cols-1 md:grid-cols-3 gap-4 md:divide-x md:divide-black/5 text-center md:text-left">
          <div className="flex flex-col justify-center items-center md:items-start px-2 py-1">
            <span className="text-[10px] font-sans font-bold opacity-50 uppercase tracking-widest block mb-0.5">Opening Hours</span>
            <span className="font-display font-black text-sm uppercase text-brand-dark">11:00 AM — 10:30 PM</span>
          </div>
          <div className="flex flex-col justify-center items-center md:items-start md:px-6 py-1">
            <span className="text-[10px] font-sans font-bold opacity-50 uppercase tracking-widest block mb-0.5">Location</span>
            <span className="font-display font-black text-sm uppercase text-brand-dark underline cursor-pointer" onClick={() => onNavigate('contact')}>City Center, Durgapur</span>
          </div>
          <div className="flex flex-col justify-center items-center md:items-start md:px-6 py-1">
            <span className="text-[10px] font-sans font-bold opacity-50 uppercase tracking-widest block mb-0.5">Twins Pride</span>
            <span className="font-display font-black text-sm uppercase text-brand-orange">Pocket Friendly & Cozy</span>
          </div>
        </div>
      </div>

      {/* Featured Section / Customer Favorites */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="mt-12 px-6 w-full max-w-6xl mx-auto"
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 mb-6">
          <div>
            <span className="text-brand-orange text-xs font-black uppercase tracking-widest font-sans">Must Try Dishes</span>
            <h2 className="text-4xl font-sans font-black text-brand-dark tracking-tighter uppercase mt-0.5">
              Customer Favorites
            </h2>
          </div>
          <button 
            id="home-view-all-favorites"
            onClick={() => onNavigate('menu')}
            className="text-brand-orange hover:text-black text-xs font-black uppercase tracking-widest flex items-center gap-1.5 group font-sans cursor-pointer transition-colors"
          >
            Full Menu 
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Horizontal Slider of Customer Favorites - slick & layout-honest */}
        <div className="flex gap-6 overflow-x-auto pb-6 pt-1 snap-x snap-mandatory scrollbar-none -mx-6 px-6 scroll-smooth">
          {favorites.map((item) => (
            <motion.div
              key={item.id}
              whileTap={{ scale: 0.98 }}
              className="min-w-[280px] sm:min-w-[310px] bg-white border border-black/10 flex-shrink-0 snap-start hover:border-black transition-all duration-300 relative flex flex-col"
            >
              {/* Card Badge */}
              <div className="absolute top-4 left-4 z-10 flex gap-2">
                <span className={`text-[10px] uppercase font-black tracking-widest px-2.5 py-1 text-white ${
                  item.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                }`}>
                  {item.isVeg ? 'Veg' : 'Non-Veg'}
                </span>
                <span className="bg-black/95 text-[10px] font-black text-brand-orange px-2.5 py-1 flex items-center gap-1">
                  <Star className="w-3 h-3 fill-brand-orange stroke-none" />
                  {item.rating}
                </span>
              </div>

              {/* Image Container */}
              <div className="h-48 w-full relative overflow-hidden bg-brand-cream border-b border-black/5">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover select-none"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Bottom Details */}
              <div className="p-5 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="font-display font-black text-brand-dark text-lg uppercase tracking-tight mb-1.5 line-clamp-1">
                    {item.name}
                  </h3>
                  <p className="text-neutral-500 text-xs font-sans font-medium line-clamp-2 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-black/5 pt-4">
                  <div className="text-left">
                    <span className="text-neutral-400 text-[10px] block font-sans font-bold uppercase tracking-wider">Price</span>
                    <span className="text-brand-dark font-sans font-black text-lg">₹{item.price}</span>
                  </div>
                  <button 
                    id={`fav-order-${item.id}`}
                    onClick={() => {
                      onNavigate('menu');
                      // Add a brief timeout to scroll to that item on the menu page
                      setTimeout(() => {
                        const el = document.getElementById(`menu-item-${item.id}`);
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }, 100);
                    }}
                    className="bg-black hover:bg-brand-orange text-white font-display font-black text-xs uppercase tracking-widest px-4 py-2 transition-colors duration-300 flex items-center gap-1 cursor-pointer"
                  >
                    Quick Order
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
