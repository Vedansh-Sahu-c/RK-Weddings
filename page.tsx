"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SplashScene from "@/components/3d/SplashScene";
import EnquiryPopup from "@/components/EnquiryPopup";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Play } from "lucide-react";

export default function Home() {
  const [showSplash, setShowSplash] = useState(true);
  const [showPopup, setShowPopup] = useState(false);
  const [hasDismissedPopup, setHasDismissedPopup] = useState(false);

  useEffect(() => {
    // Show popup after 2.5 seconds
    const timer = setTimeout(() => {
      if (!hasDismissedPopup) setShowPopup(true);
    }, 2500);
    return () => clearTimeout(timer);
  }, [hasDismissedPopup]);

  const handleDismissPopup = () => {
    setShowPopup(false);
    setHasDismissedPopup(true);
    // Add a tiny delay before hiding splash to let popup exit animation play out
    setTimeout(() => {
      setShowSplash(false);
    }, 400);
  };

  // The actual homepage content
  const HomepageContent = () => (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#1A0A0F]">
        <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen">
          {/* Using a placeholder for video. Normally this would be a looping cinematic <video> */}
          <div className="w-full h-full bg-gradient-to-b from-[#2d1018] to-[#1a0a0f]" />
          {/* Subtle 3D accent in corner */}
          <div className="absolute bottom-10 right-10 w-32 h-32 opacity-50">
             {/* Small 3D element could go here */}
          </div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <span className="text-gold tracking-[0.3em] text-sm uppercase font-poppins mb-6 block">
              RK Weddings
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-playfair italic text-5xl md:text-7xl lg:text-8xl text-white leading-tight mb-8"
          >
            Your Love Story, <br />
            <span className="text-softPink">Told Forever.</span>
          </motion.h1>

          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="font-poppins font-light text-white/80 text-lg md:text-xl mb-12"
          >
            Photography · Cinematography · Drone · Reels
          </motion.p>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <Link
              href="/portfolio"
              className="px-8 py-4 bg-transparent border border-white/30 text-white rounded-full font-poppins hover:bg-white hover:text-[#1A0A0F] transition-all duration-300"
            >
              Begin Your Story
            </Link>
          </motion.div>
        </div>
        
        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center z-10"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-white/50 to-transparent" />
        </motion.div>
      </section>

      {/* Featured Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-accent font-poppins text-sm uppercase tracking-wider mb-2 block">Featured Stories</span>
            <h2 className="font-playfair italic text-4xl text-deepMaroon">Moments We've Framed</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item, i) => (
              <motion.div 
                key={item}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl cursor-pointer"
              >
                {/* Placeholder for images */}
                <div className="absolute inset-0 bg-[#E8B4B8]/20 transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-8 left-8">
                  <h3 className="text-white font-playfair italic text-2xl mb-1">A Royal Affair</h3>
                  <p className="text-white/70 font-poppins text-sm">Jaipur, Rajasthan</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/portfolio" className="inline-block border-b border-accent text-accent font-poppins pb-1 hover:text-deepMaroon transition-colors">
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>
      
      {/* Services Strip */}
      <section className="py-20 bg-[#F8D7DA]/30">
        <div className="container mx-auto px-6">
           <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
             {['Photography', 'Cinematography', 'Pre-Wedding', 'Drone Coverage', 'Reels'].map((service, i) => (
               <div key={i} className="flex flex-col items-center justify-center gap-4">
                 <div className="w-16 h-16 rounded-full border border-rosePink/50 flex items-center justify-center bg-white shadow-sm text-accent">
                   ✨
                 </div>
                 <span className="font-poppins text-sm text-text/80">{service}</span>
               </div>
             ))}
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );

  return (
    <>
      <AnimatePresence>
        {showSplash && (
          <motion.div
            key="splash"
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#1a0a0f] to-[#2d1018]"
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <SplashScene />
            
            <div className="relative z-10 text-center pointer-events-none flex flex-col items-center justify-center h-full">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="text-gold tracking-[0.3em] text-sm font-poppins mb-6"
              >
                EST. 2011
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="font-playfair italic text-6xl md:text-8xl text-white mb-6 drop-shadow-2xl"
              >
                RK Weddings
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 1 }}
                className="font-poppins font-light text-white/80 text-lg md:text-xl"
              >
                Photography · Cinematography · Drone · Reels
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPopup && <EnquiryPopup onDismiss={handleDismissPopup} />}
      </AnimatePresence>

      {!showSplash && <HomepageContent />}
    </>
  );
}
