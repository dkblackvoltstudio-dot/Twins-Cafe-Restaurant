import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Clock, ArrowUpRight, CheckCircle, ExternalLink, Flame, ShieldAlert } from 'lucide-react';

export default function ContactView() {
  const [isOpenState, setIsOpenState] = useState<{ isOpen: boolean; text: string }>({ isOpen: true, text: 'Open Now' });

  // Dynamically calculate if cafe is open (Hours: 11:00 AM - 10:30 PM -> 11:00 - 22:30 IST/Local)
  useEffect(() => {
    const calculateStatus = () => {
      const now = new Date();
      
      // Let's get current Indian time (IST is UTC +5:30)
      // Since India doesn't observe DST, we can calculate IST offset exactly
      const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000);
      const istOffsetStr = 5.5; // IST UTC+5.5
      const istTime = new Date(utcTime + (3600000 * istOffsetStr));
      
      const hours = istTime.getHours();
      const minutes = istTime.getMinutes();
      const timeVal = hours * 100 + minutes;

      const openingTime = 1100; // 11:00 AM
      const closingTime = 2230; // 10:30 PM

      const isOpen = timeVal >= openingTime && timeVal <= closingTime;

      setIsOpenState({
        isOpen,
        text: isOpen ? 'Open Now' : 'Closed - Coffee & Delights Open at 11:00 AM'
      });
    };

    calculateStatus();
    // Refresh check hourly
    const interval = setInterval(calculateStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full flex flex-col pb-20 max-w-6xl mx-auto px-6 pt-4 text-left">
      {/* Title */}
      <span className="text-brand-orange text-xs font-black uppercase tracking-widest font-sans">Get in Touch</span>
      <h1 className="text-4xl sm:text-5xl font-sans font-black text-brand-dark tracking-tighter uppercase mb-2">
        Visit Twins Today
      </h1>
      <p className="text-neutral-500 font-sans text-xs sm:text-sm mb-8 max-w-sm">
        We are located in the most happening hub of Durgapur. Drive down or dial us for instant orders at your doorstep!
      </p>

      {/* Embedded Map Section */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="w-full h-80 rounded-none overflow-hidden border border-black/10 mb-8 relative"
      >
        <iframe
          src="https://maps.google.com/maps?q=Twins%20Cafe%20and%20Restaurant%20City%20Center%20Durgapur&t=&z=15&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Twins Cafe Durgapur Google Map"
        ></iframe>
      </motion.div>

      {/* Quick Contact Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {/* Address Card */}
        <a 
          id="contact-address-card"
          href="https://maps.google.com/?q=Twins+Cafe+Restaurant+City+Center+Durgapur"
          target="_blank"
          rel="noopener noreferrer"
          className="p-6 bg-white border border-black/10 hover:border-black rounded-none shadow-xs transition-all duration-300 group text-left block"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 bg-brand-orange text-white flex items-center justify-center rounded-none font-bold">
              <MapPin className="w-5 h-5" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-neutral-300 group-hover:text-brand-orange group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </div>
          <h3 className="font-sans font-black text-brand-dark uppercase text-base mb-1.5">Our Address</h3>
          <p className="text-neutral-500 font-sans text-xs leading-relaxed">
            City Center, near Junction Mall Area, Durgapur, West Bengal 713216
          </p>
          <span className="text-[10px] font-sans font-black text-brand-orange uppercase tracking-widest block mt-4">Tap to Open Maps</span>
        </a>

        {/* Phone Card */}
        <a 
          id="contact-phone-card"
          href="tel:+919876543210"
          className="p-6 bg-white border border-black/10 hover:border-black rounded-none shadow-xs transition-all duration-300 group text-left block"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 bg-brand-orange text-white flex items-center justify-center rounded-none font-bold">
              <Phone className="w-5 h-5" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-neutral-300 group-hover:text-brand-orange group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </div>
          <h3 className="font-sans font-black text-brand-dark uppercase text-base mb-1.5">Phone Number</h3>
          <p className="text-neutral-500 font-sans text-xs leading-relaxed">
            Call +91 98765 43210 to reserve seats or place home delivery instantly.
          </p>
          <span className="text-[10px] font-sans font-black text-brand-orange uppercase tracking-widest block mt-4">Tap to Order Now</span>
        </a>

        {/* Dynamic Opening Hours Card */}
        <div 
          className="p-6 bg-white border border-black/10 rounded-none shadow-xs text-left"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-brand-orange text-white flex items-center justify-center rounded-none font-bold">
              <Clock className="w-5 h-5" />
            </div>
            {/* Dynamic visual indicator */}
            <span className={`inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 ${
              isOpenState.isOpen ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${isOpenState.isOpen ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
              {isOpenState.isOpen ? 'OPEN' : 'CLOSED'}
            </span>
          </div>
          <h3 className="font-sans font-black text-brand-dark uppercase text-base mb-1.5">Hours of Vibe</h3>
          <p className="text-neutral-500 font-sans text-xs leading-relaxed">
            We serve food and smiles from 11:00 AM to 10:30 PM, all 7 days of the week.
          </p>
          <span className={`text-[10px] font-sans font-black uppercase tracking-widest block mt-4 ${
            isOpenState.isOpen ? 'text-emerald-600' : 'text-neutral-400'
          }`}>
            {isOpenState.text}
          </span>
        </div>
      </div>

      {/* Copywriting Friendly Outro */}
      <div className="bg-brand-orange text-white p-8 md:p-10 border border-black/15 shadow-xl text-left flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h3 className="font-sans font-black text-2xl uppercase tracking-tighter">Twins Cafe Can't Wait to Serve You!</h3>
          <p className="text-stone-100 font-sans text-xs sm:text-sm font-medium mt-1.5">
            Drop by today with your friends or family and submerge into our premium pocket-friendly menu! Let's build sweet memories together.
          </p>
        </div>
        <a 
          id="visit-us-direct"
          href="https://maps.google.com/?q=Twins+Cafe+Restaurant+City+Center+Durgapur"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-black hover:bg-white hover:text-black text-white font-display font-black text-xs uppercase tracking-widest px-6 py-4 transition-colors duration-300 flex items-center justify-center gap-1.5 shrink-0"
        >
          Directions to twins
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
