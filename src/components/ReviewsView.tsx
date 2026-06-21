import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, ChevronLeft, ChevronRight, MessageSquareCode, ShieldCheck, Sparkles, AlertCircle } from 'lucide-react';
import { REVIEWS } from '../data';

export default function ReviewsView() {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % REVIEWS.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  return (
    <div className="w-full flex flex-col pb-20 max-w-xl mx-auto px-6 pt-4 text-left">
      {/* Title */}
      <span className="text-brand-orange text-xs font-black uppercase tracking-widest font-sans">Social Proof</span>
      <h1 className="text-4xl sm:text-5xl font-sans font-black text-brand-dark tracking-tighter uppercase mb-2">
        Loved By Foodies
      </h1>
      <p className="text-neutral-500 font-sans text-xs sm:text-sm mb-8 max-w-sm">
        See why locals in Durgapur rate Twins Cafe &amp; Restaurant as their favorite cozy, pocket-friendly food hangout.
      </p>

      {/* Aggregate review dashboard badge */}
      <div className="bg-brand-cream border border-black/10 rounded-none p-5 flex items-center justify-between gap-3 mb-8">
        <div>
          <div className="flex items-center gap-1.5">
            <span className="font-sans font-black text-3xl text-brand-dark">4.4</span>
            <div className="flex text-amber-500">
              <Star className="w-4 h-4 fill-brand-orange text-brand-orange stroke-none" />
              <Star className="w-4 h-4 fill-brand-orange text-brand-orange stroke-none" />
              <Star className="w-4 h-4 fill-brand-orange text-brand-orange stroke-none" />
              <Star className="w-4 h-4 fill-brand-orange text-brand-orange stroke-none" />
              <Star className="w-4 h-4 fill-brand-orange/20 text-brand-orange/30 stroke-none" />
            </div>
          </div>
          <p className="text-[10px] font-sans font-black text-neutral-400 uppercase tracking-widest mt-1">Google Business Rating</p>
        </div>
        <div className="text-right">
          <p className="font-sans font-black text-lg text-brand-dark">310+ Reviews</p>
          <p className="text-[10px] font-sans font-black text-emerald-600 uppercase tracking-widest flex items-center justify-end gap-1 mt-0.5">
            <ShieldCheck className="w-3.5 h-3.5" /> Verified Locals
          </p>
        </div>
      </div>

      {/* Review Slider card (Interactive testimonial) */}
      <div className="relative mb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIdx}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-none border border-black/15 p-6 pt-10 relative flex flex-col justify-between min-h-[260px]"
          >
            {/* Quote Icon Background ornament */}
            <div className="absolute top-5 right-6 opacity-5 text-neutral-900 pointer-events-none">
              <Quote className="w-16 h-16 fill-current" />
            </div>

            <div>
              {/* Star rating */}
              <div className="flex text-brand-orange gap-1 mb-4">
                {Array.from({ length: REVIEWS[activeIdx].rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-orange stroke-none" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-brand-dark font-sans text-sm sm:text-base leading-relaxed font-semibold italic mb-6">
                "{REVIEWS[activeIdx].text}"
              </p>
            </div>

            {/* User Info footer inside card */}
            <div className="flex items-center gap-3.5 border-t border-black/5 pt-4">
              <div className="w-11 h-11 rounded-none border border-black/10 overflow-hidden bg-brand-cream relative">
                <img 
                  src={REVIEWS[activeIdx].avatar} 
                  alt={REVIEWS[activeIdx].name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="text-left">
                <h4 className="font-sans font-black text-brand-dark uppercase tracking-tight text-sm">
                  {REVIEWS[activeIdx].name}
                </h4>
                <p className="text-neutral-400 font-sans text-[10px] leading-tight mt-1 uppercase font-bold tracking-wider">
                  {REVIEWS[activeIdx].badge} • {REVIEWS[activeIdx].date}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel controls */}
        <div className="flex items-center justify-end gap-3 mt-4">
          <button
            id="review-prev-btn"
            onClick={handlePrev}
            className="w-10 h-10 rounded-none border border-black/15 hover:border-black bg-white flex items-center justify-center text-brand-dark hover:text-brand-orange transition-all active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <span className="text-[11px] font-mono font-bold text-neutral-400 uppercase tracking-widest">
            {activeIdx + 1} / {REVIEWS.length}
          </span>

          <button
            id="review-next-btn"
            onClick={handleNext}
            className="w-10 h-10 rounded-none border border-black/15 hover:border-black bg-white flex items-center justify-center text-brand-dark hover:text-brand-orange transition-all active:scale-95 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Primary CTA: Read more on Google */}
      <div className="text-center mt-6">
        <a 
          id="reviews-view-on-google"
          href="https://www.google.com/search?q=Twins+Cafe+and+Restaurant+City+Center+Durgapur+Reviews" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2.5 bg-black hover:bg-brand-orange text-white font-display font-black text-xs uppercase tracking-widest py-4 transition-colors duration-300 shadow-sm"
        >
          <img 
            src="https://www.google.com/images/branding/googleg/1x/googleg_standard_color_128dp.png" 
            alt="Google G logo" 
            className="w-4.5 h-4.5 bg-white p-0.5 rounded-full"
            referrerPolicy="no-referrer"
          />
          Read more on Google Reviews
        </a>
        <div className="flex items-center justify-center gap-1.5 text-[10px] text-neutral-400 font-sans mt-3">
          <AlertCircle className="w-3.5 h-3.5" />
          Opens external Google Maps reviews stream
        </div>
      </div>
    </div>
  );
}
