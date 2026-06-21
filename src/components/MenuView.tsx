import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Leaf, Info, Sparkles, Star, PhoneCall } from 'lucide-react';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';

export default function MenuView() {
  const [selectedCategory, setSelectedCategory] = useState<'Starters' | 'Biryani' | 'Main Course' | 'Desserts' | 'Drinks'>('Starters');
  const [vegetarianOnly, setVegetarianOnly] = useState<boolean>(false);
  const categories: Array<'Starters' | 'Biryani' | 'Main Course' | 'Desserts' | 'Drinks'> = [
    'Starters', 'Biryani', 'Main Course', 'Desserts', 'Drinks'
  ];

  // Map category strings to display titles
  const categoryDisplayNames = {
    'Starters': 'Starters',
    'Biryani': 'Royal Biryani',
    'Main Course': 'Indian Main Course',
    'Desserts': 'Sweet Desserts',
    'Drinks': 'Refreshing Drinks'
  };

  // Keep references to section elements so we can jump to them
  const sectionRefs = {
    'Starters': useRef<HTMLDivElement>(null),
    'Biryani': useRef<HTMLDivElement>(null),
    'Main Course': useRef<HTMLDivElement>(null),
    'Desserts': useRef<HTMLDivElement>(null),
    'Drinks': useRef<HTMLDivElement>(null),
  };

  // Scroll to targeted section
  const handleCategoryClick = (category: 'Starters' | 'Biryani' | 'Main Course' | 'Desserts' | 'Drinks') => {
    setSelectedCategory(category);
    const ref = sectionRefs[category]?.current;
    if (ref) {
      // Offset due to the sticky category navigation bar (approx 60-70px)
      const offset = 120;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = ref.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Monitor scroll to update active category in the sticky header bar dynamic
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140; // Add category bar offset

      for (const category of categories) {
        const ref = sectionRefs[category]?.current;
        if (ref) {
          const top = ref.offsetTop;
          const height = ref.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setSelectedCategory(category);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filter food items based on veg state
  const getFilteredItems = (category: typeof categories[number]) => {
    let items = MENU_ITEMS.filter(it => it.category === category);
    if (vegetarianOnly) {
      items = items.filter(it => it.isVeg);
    }
    return items;
  };

    return (
      <div className="w-full flex flex-col pb-20 max-w-6xl mx-auto px-6 pt-4">
        {/* Search / Filter Section */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="text-left">
            <span className="text-brand-orange text-xs font-black uppercase tracking-widest font-sans">Fresh &amp; Pocket Friendly</span>
            <h1 className="text-4xl sm:text-5xl font-sans font-black text-brand-dark tracking-tighter uppercase mt-0.5">
              Our Digital Menu
            </h1>
          </div>
  
          {/* Veg filter toggle */}
          <button
            id="menu-toggle-veg"
            onClick={() => setVegetarianOnly(!vegetarianOnly)}
            className={`flex items-center gap-2 px-5 py-3 rounded-none text-xs font-black font-sans uppercase tracking-widest transition-colors duration-300 border cursor-pointer ${
              vegetarianOnly 
                ? 'bg-emerald-600 border-emerald-600 text-white' 
                : 'bg-white border-black/10 text-brand-dark hover:border-black'
            }`}
          >
            <Leaf className={`w-4 h-4 ${vegetarianOnly ? 'fill-white text-white' : 'text-neutral-400'}`} />
            {vegetarianOnly ? 'Pure Veg Only' : 'Filter Pure Veg'}
          </button>
        </div>
  
        {/* Sticky Category Bar - Beautiful Bold Ribbons */}
        <div className="sticky top-[72px] z-40 bg-white/95 backdrop-blur-md py-4 border-b border-black/5 -mx-6 px-6 flex items-center justify-start overflow-x-auto scrollbar-none gap-2.5 mb-10 select-none">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                id={`menu-cat-btn-${cat}`}
                key={cat}
                onClick={() => handleCategoryClick(cat)}
                className={`px-5 py-2.5 rounded-none font-display font-black text-[11px] uppercase tracking-widest transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-brand-orange text-white shadow-md'
                    : 'bg-brand-cream text-neutral-600 border border-black/5 hover:border-black/20'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
  
        {/* Menu Categories list layout */}
        <div className="flex flex-col gap-14">
          {categories.map((cat) => {
            const items = getFilteredItems(cat);
  
            return (
              <div 
                key={cat} 
                ref={sectionRefs[cat]}
                className="scroll-mt-32 text-left"
              >
                {/* Category Header */}
                <div className="flex items-end justify-between mb-6 border-b-2 border-black pb-2">
                  <h2 className="font-sans font-black text-2xl uppercase tracking-tighter text-brand-dark">
                    {categoryDisplayNames[cat]}
                  </h2>
                  <span className="text-[10px] bg-brand-cream border border-black/5 text-brand-orange px-2.5 py-1 font-black uppercase tracking-widest">
                    {items.length} {items.length === 1 ? 'dish' : 'dishes'}
                  </span>
                </div>
  
                {items.length === 0 ? (
                  <div className="bg-brand-cream border border-black/5 p-8 text-center text-neutral-500 text-sm font-sans flex flex-col items-center justify-center gap-1">
                    <span className="font-bold text-brand-dark uppercase tracking-wide">No pure-veg items in {cat}</span>
                    <span className="text-xs text-neutral-400">Toggle the Pure Veg filter to view all menu choices.</span>
                  </div>
                ) : (
                  /* Grid Box: Image on left, Item details + Price on right */
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {items.map((item) => (
                      <motion.div
                        id={`menu-item-${item.id}`}
                        key={item.id}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ duration: 0.3 }}
                        className="p-4 bg-white border border-black/10 flex gap-4 hover:border-black transition-all duration-300 relative"
                      >
                        {/* Left: Image */}
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-none overflow-hidden bg-brand-cream flex-shrink-0 relative border border-black/5">
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="w-full h-full object-cover filter brightness-95"
                            referrerPolicy="no-referrer"
                          />
                          {/* Veg icon */}
                          <div className="absolute top-2 left-2 bg-white p-1 border border-black/10 flex items-center justify-center">
                            <span className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-emerald-600' : 'bg-red-600'}`} />
                          </div>
                        </div>
  
                        {/* Right: Item details */}
                        <div className="flex flex-col justify-between flex-grow">
                          <div>
                            <div className="flex items-start justify-between gap-1.5">
                              <h3 className="font-sans font-black text-brand-dark text-base uppercase tracking-tight leading-none line-clamp-1">
                                {item.name}
                              </h3>
                              <span className="text-brand-orange font-sans font-black text-base whitespace-nowrap">
                                ₹{item.price}
                              </span>
                            </div>
  
                            {/* Quick rating */}
                            <div className="flex items-center gap-1 mt-1 mb-1.5">
                              <span className="text-[11px] font-black text-brand-dark font-sans flex items-center gap-0.5">
                                <Star className="w-3.5 h-3.5 fill-brand-orange stroke-none" /> {item.rating}
                              </span>
                              <span className="text-[10px] text-neutral-400 font-sans font-medium">({item.reviewsCount} orders)</span>
                            </div>
  
                            <p className="text-neutral-500 text-xs font-sans leading-relaxed line-clamp-2">
                              {item.description}
                            </p>
                          </div>
  
                          {/* Order button click triggers phone call */}
                          <div className="flex justify-end mt-2">
                            <a
                              id={`order-${item.id}`}
                              href={`tel:+919876543210`}
                              className="bg-black hover:bg-brand-orange text-white font-display font-black text-[10px] uppercase tracking-widest px-3 py-1.5 transition-colors duration-300"
                            >
                              Order Now
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
  
        {/* Appetizing Digital Menu Disclaimer Card - massive bold block */}
        <div className="mt-16 bg-brand-dark p-8 md:p-12 text-center text-white relative overflow-hidden border border-black/15 shadow-2.5xl">
          <span className="text-brand-orange text-xs font-black uppercase tracking-widest block mb-2">Twins Guarantee</span>
          <h3 className="font-sans font-black text-3xl uppercase tracking-tighter mb-3">Craving Something Special?</h3>
          <p className="text-neutral-300 text-xs sm:text-sm font-sans max-w-lg mx-auto leading-relaxed mb-6 opacity-85">
            All our ingredients are selected fresh daily and cooked with pristine love. To request customized spices or enquire about group party bookings, dial our manager directly!
          </p>
          <a 
            id="menu-disclaimer-call"
            href="tel:+919876543210" 
            className="bg-brand-orange hover:bg-white hover:text-black text-white font-display font-black text-xs uppercase tracking-widest px-8 py-4 transition-colors duration-300 shadow-lg active:scale-95 inline-block"
          >
            Call Manager (+91 98765 43210)
          </a>
        </div>
      </div>
    );
}
