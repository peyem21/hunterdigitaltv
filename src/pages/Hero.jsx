import React from "react";
import { motion } from "framer-motion"; 
import MusicBars from "../components/animinations/MusicBars";
import HUNTER_DIGITAL_logo_motion from "../videos/HUNTER_DIGITAL_logo_motion.mp4";

const Hero = () => (
  <section id="home" className="relative w-full overflow-hidden">
    {/* Video Section */}
    <div className="relative w-full h-[60vh]">
      <video 
        className="w-full h-full object-cover" 
        autoPlay 
        muted 
        loop 
        playsInline
      >
        <source src={HUNTER_DIGITAL_logo_motion} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black opacity-60" />
    </div>

    {/* Content Section */}
    <div className="relative z-10 text-center px-4 py-12 bg-black">
      <motion.h1 
        initial={{ opacity: 0, y: -40 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 1 }}
        className="text-5xl md:text-6xl font-black text-white mb-4"
      >
        Your Music, Amplified
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0, y: 40 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 1, delay: 0.5 }}
        className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto"
      >
        Professional distribution and promotion services
      </motion.p>

      {/* Animated Music Bars */}
      <div className="mt-8 flex justify-center">
        <MusicBars />
      </div>
    </div>
  </section>
);

export default Hero;
