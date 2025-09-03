import React from "react";
import { motion } from "framer-motion";

const services = [
  { title: "Music Distribution", desc: "Get your music on Spotify, Apple Music, and more." },
  { title: "Marketing & Promotion", desc: "Digital campaigns to grow your fanbase." },
  { title: "Label Services", desc: "Support for independent labels and artists." },
  { title: "Artist Development", desc: "Coaching and strategy for long-term success." }
];

export default function Services() {
  return (
    <section className="px-6 py-20 min-h-screen bg-black relative overflow-hidden">
      {/* Dynamic background elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/3 w-96 h-96 bg-red-600 rounded-full opacity-5"
          animate={{ 
            scale: [1, 1.5, 1],
            rotate: [0, 180, 360],
            x: [-50, 50, -50],
            y: [-30, 30, -30]
          }}
          transition={{ 
            duration: 15, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-red-500 rounded-full opacity-5"
          animate={{ 
            scale: [1.5, 1, 1.5],
            rotate: [360, 180, 0],
            x: [50, -50, 50],
            y: [30, -30, 30]
          }}
          transition={{ 
            duration: 12, 
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Central title hub */}
        <motion.div 
          className="text-center mb-8 relative z-10"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.h1 
            className="text-5xl md:text-6xl font-black mb-6 relative"
            style={{
              background: "linear-gradient(45deg, #ef4444, #dc2626, #b91c1c, #ef4444)",
              backgroundSize: "300% 300%",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            OUR SERVICES
          </motion.h1>
          
          {/* Central connecting lines */}
          <motion.div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
          >
            {[45, 135, 225, 315].map((rotation, index) => (
              <motion.div
                key={index}
                className="absolute w-40 h-0.5 bg-gradient-to-r from-red-600/60 to-transparent origin-left"
                style={{ transform: `rotate(${rotation}deg)` }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.8 + index * 0.2, duration: 0.8 }}
              />
            ))}
          </motion.div>
        </motion.div>

        {/* Orbital service cards arrangement */}
        <div className="relative mt-32 min-h-[600px]">
          {services.map((service, index) => {
            // Calculate unique positions for each card with proper spacing
            const positions = [
              { top: '5%', left: '8%', rotate: -15 },       // Top-left
              { top: '5%', right: '8%', rotate: 15 },       // Top-right
              { bottom: '5%', left: '3%', rotate: -10 },    // Bottom-left
              { bottom: '5%', right: '12%', rotate: 10 }    // Bottom-right
            ];

            const position = positions[index];
            
            return (
              <motion.div
                key={index}
                className="absolute"
                style={{
                  top: position.top,
                  left: position.left,
                  right: position.right,
                  bottom: position.bottom,
                  width: '280px'
                }}
                initial={{ 
                  opacity: 0, 
                  scale: 0.3,
                  rotateY: -90,
                  x: index % 2 === 0 ? -100 : 100
                }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  rotateY: 0,
                  x: 0
                }}
                transition={{ 
                  delay: 2 + index * 0.3,
                  duration: 1,
                  ease: "easeOut",
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  scale: 1.1,
                  rotateZ: position.rotate * 0.5,
                  transition: { duration: 0.3 }
                }}
              >
                <motion.div
                  className="group relative"
                  animate={{
                    rotateZ: [position.rotate, position.rotate + 5, position.rotate],
                  }}
                  transition={{
                    duration: 6 + index,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  {/* Animated outer ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-red-600 opacity-30 scale-110"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8 + index * 2, repeat: Infinity, ease: "linear" }}
                  />

                  {/* Card container */}
                  <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-800 p-6 rounded-3xl border border-gray-700 group-hover:border-red-500 transition-all duration-500 overflow-hidden">
                    {/* Animated corner elements */}
                    <div className="absolute top-2 right-2 w-4 h-4 bg-red-600 rotate-45 opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-2 left-2 w-3 h-3 bg-red-500 rounded-full opacity-40 group-hover:opacity-80 transition-opacity duration-300" />

                    {/* Pulsing background effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-red-600/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100"
                      animate={{
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />

                    {/* Content */}
                    <motion.h3 
                      className="text-xl font-bold text-white mb-3 group-hover:text-red-400 transition-colors duration-300"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 2.5 + index * 0.3, duration: 0.6 }}
                    >
                      {service.title}
                    </motion.h3>
                    
                    <motion.p 
                      className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 2.7 + index * 0.3, duration: 0.6 }}
                    >
                      {service.desc}
                    </motion.p>

                    {/* Connecting line to center */}
                    <motion.div
                      className="absolute w-0.5 h-16 bg-gradient-to-t from-red-600/50 to-transparent"
                      style={{
                        top: '50%',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        transformOrigin: 'top center'
                      }}
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ delay: 3 + index * 0.2, duration: 0.8 }}
                    />
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Floating accent elements */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`accent-${i}`}
            className="absolute w-1 h-1 bg-red-500 rounded-full opacity-40"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${20 + Math.random() * 60}%`,
            }}
            animate={{
              y: [-10, -30, -10],
              x: [-5, 5, -5],
              opacity: [0.4, 0.8, 0.4],
              scale: [1, 1.5, 1]
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeInOut"
            }}
          />
        ))}

        {/* Central pulse effect */}
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-red-600 rounded-full"
          animate={{
            scale: [1, 3, 1],
            opacity: [0.8, 0.2, 0.8]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </section>
  );
}