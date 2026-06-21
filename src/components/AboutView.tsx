import { motion } from 'motion/react';
import { ChefHat, ShieldCheck, HeartPulse, Sparkles, MapPin, Smile, PiggyBank } from 'lucide-react';
import { VIBE_IMAGES } from '../data';

export default function AboutView() {
  return (
    <div className="w-full flex flex-col pb-20 max-w-6xl mx-auto px-6 pt-4 text-left">
      {/* Title */}
      <span className="text-brand-orange text-xs font-black uppercase tracking-widest font-sans">Our Story</span>
      <h1 className="text-4xl sm:text-5xl font-sans font-black text-brand-dark tracking-tighter uppercase mb-8">
        Twins Cafe &amp; Vibe
      </h1>

      {/* Story & About us */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-16">
        <motion.div 
          initial={{ opacity: 0, x: -15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-5 text-left"
        >
          <h2 className="font-sans font-black text-2xl text-brand-dark uppercase tracking-tight leading-none">
            The Ultimate Hangout Spot in Durgapur
          </h2>
          <p className="text-neutral-600 font-sans text-sm sm:text-base leading-relaxed">
            Founded with a vision of blending cozy ambient aesthetics with mouth-watering recipes, <strong>Twins Cafe &amp; Restaurant</strong> has officially become the top go-to hangout spot in Durgapur for all generations. From students sharing group studies over coffee to families enjoying hearty weekend dinners, we welcome everyone with open arms.
          </p>
          <p className="text-neutral-600 font-sans text-sm sm:text-base leading-relaxed">
            Our absolute promise is simple: we source fresh, high-quality ingredients daily and produce excellent veg and non-veg dishes with pure hygiene. We believe that fine food and top-tier ambiance should remain light on your wallet, making delicious hangouts truly pocket-friendly for all. 
          </p>
          <div className="flex items-center gap-2 text-brand-orange text-xs font-black font-sans uppercase tracking-widest mt-2">
            <MapPin className="w-4 h-4 text-brand-orange" />
            Located at City Center, Durgapur
          </div>
        </motion.div>

        {/* Story visual card with highlight badge */}
        <motion.div 
          initial={{ opacity: 0, x: 15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-none overflow-hidden border border-black/10 aspect-video md:aspect-square bg-brand-cream"
        >
          <img 
            src={VIBE_IMAGES[0].image} 
            alt="Twins Cafe welcoming atmosphere" 
            className="w-full h-full object-cover filter brightness-95"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 bg-black/85 border border-white/10 p-4 rounded-none flex items-center justify-between">
            <h4 className="text-white text-xs font-black uppercase tracking-widest font-sans">Cozy Ambiance Inside</h4>
            <span className="text-brand-orange text-xs font-black flex items-center gap-1 uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 fill-brand-orange stroke-none" />
              Twins Magic
            </span>
          </div>
        </motion.div>
      </div>

      {/* Values Section */}
      <div className="mb-16">
        <h3 className="font-sans font-black text-2xl uppercase tracking-tighter text-brand-dark border-b-2 border-black pb-2 mb-6">
          Our Three Golden Rules
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-6 bg-white border border-black/10 rounded-none hover:border-black transition-all duration-300"
          >
            <div className="w-12 h-12 bg-brand-orange text-white flex items-center justify-center rounded-none mb-4 shadow-sm font-bold">
              <ChefHat className="w-6 h-6" />
            </div>
            <h4 className="font-sans font-black text-brand-dark uppercase tracking-tight text-lg mb-2">Quality &amp; Fresh Food</h4>
            <p className="text-neutral-500 font-sans text-xs leading-relaxed">
              We never compromise. Every plate of hot Chicken Lollipop or fresh Paneer special is cooked fresh with authentic herbs and premium spices.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-6 bg-white border border-black/10 rounded-none hover:border-black transition-all duration-300"
          >
            <div className="w-12 h-12 bg-brand-orange text-white flex items-center justify-center rounded-none mb-4 shadow-sm font-bold">
              <PiggyBank className="w-6 h-6" />
            </div>
            <h4 className="font-sans font-black text-brand-dark uppercase tracking-tight text-lg mb-2">Truly Pocket Friendly</h4>
            <p className="text-neutral-500 font-sans text-xs leading-relaxed">
              We designed twins to be highly affordable. Get premium, high-quality café meals, snacks, and rich creamy cold coffee at unmatched price tags.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="p-6 bg-white border border-black/10 rounded-none hover:border-black transition-all duration-300"
          >
            <div className="w-12 h-12 bg-brand-orange text-white flex items-center justify-center rounded-none mb-4 shadow-sm font-bold">
              <Smile className="w-6 h-6" />
            </div>
            <h4 className="font-sans font-black text-brand-dark uppercase tracking-tight text-lg mb-2">Cozy Vibe &amp; Ambiance</h4>
            <p className="text-neutral-500 font-sans text-xs leading-relaxed">
              Soft wood textures, ambient glowing lights, and comfortable loungers. It is an ideal space to study, laugh, take a break, or capture pretty pictures.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Vibe Gallery (Masonry style Grid / Pinterest vibe) */}
      <div className="pb-10">
        <div className="mb-6">
          <span className="text-brand-orange text-xs font-black uppercase tracking-widest font-sans">Visual Journey</span>
          <h3 className="font-sans font-black text-3xl uppercase tracking-tighter text-brand-dark mt-0.5">
            The Cozy Cafe Showcase
          </h3>
        </div>

        {/* Grid layout mirroring Pinterest vibe */}
        <div className="grid grid-cols-12 gap-5">
          {VIBE_IMAGES.map((img, idx) => (
            <motion.div
              id={`vibe-gallery-img-${img.id}`}
              key={img.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              className={`${img.widthClass} ${img.heightClass} relative rounded-none border border-black/10 overflow-hidden hover:border-black transition-all duration-300 bg-brand-cream`}
            >
              <img 
                src={img.image} 
                alt={img.title} 
                className="w-full h-full object-cover filter brightness-90 hover:brightness-100 hover:scale-105 transition duration-550"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-3 left-4 right-4 bg-black/90 p-3 rounded-none block pointer-events-none border border-white/5">
                <p className="text-white text-xs font-sans font-black uppercase tracking-wide line-clamp-1">{img.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
