import React from "react";
import { motion } from "framer-motion";
import Hero from "./Hero";
import { 
  Music, 
  TrendingUp, 
  Users, 
  Award, 
  Play, 
  ArrowRight,
  Star,
  Globe,
  Headphones,
  Zap,
  Shield,
  Target,
  Disc,
  Megaphone,
  Building2,
  GraduationCap,
  DollarSign,
  BarChart3
} from "lucide-react";

// Placeholder components
// const Hero = () => (
//   <div className="h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center">
//     <div className="text-center">
//       <h1 className="text-6xl font-black text-white mb-4">Your Music, Amplified</h1>
//       <p className="text-xl text-gray-400">Professional distribution and promotion services</p>
//     </div>
//   </div>
// );

const ServicesSection = () => {
  const coreServices = [
    {
      icon: <Disc size={48} />,
      title: "Music Distribution",
      description: "Get your tracks on Spotify, Apple Music, Amazon, and 150+ platforms worldwide",
      features: ["Global reach", "Instant delivery", "Keep 100% rights"],
      gradient: "from-blue-500 to-cyan-500",
      delay: 0.2,
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=200&fit=crop&crop=center"
    },
    {
      icon: <Megaphone size={48} />,
      title: "Digital Marketing",
      description: "Strategic campaigns to grow your fanbase and increase streams organically",
      features: ["Social media", "Playlist pitching", "PR campaigns"],
      gradient: "from-purple-500 to-pink-500",
      delay: 0.4,
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=200&fit=crop&crop=center"
    },
    {
      icon: <Building2 size={48} />,
      title: "Label Services",
      description: "Complete label support for independent artists and emerging record labels",
      features: ["A&R support", "Release strategy", "Brand development"],
      gradient: "from-green-500 to-emerald-500",
      delay: 0.6,
      image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&h=200&fit=crop&crop=center"
    },
    {
      icon: <GraduationCap size={48} />,
      title: "Artist Development",
      description: "Professional coaching and mentorship to accelerate your music career",
      features: ["Career coaching", "Industry connections", "Skill development"],
      gradient: "from-orange-500 to-red-500",
      delay: 0.8,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=200&fit=crop&crop=center"
    },
    {
      icon: <DollarSign size={48} />,
      title: "Monetization",
      description: "Maximize revenue through multiple income streams and royalty optimization",
      features: ["Revenue optimization", "Sync licensing", "Brand partnerships"],
      gradient: "from-yellow-500 to-orange-500",
      delay: 1.0,
      image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&h=200&fit=crop&crop=center"
    },
    {
      icon: <BarChart3 size={48} />,
      title: "Analytics & Insights",
      description: "Detailed performance analytics and market insights to guide your strategy",
      features: ["Real-time data", "Market analysis", "Growth tracking"],
      gradient: "from-indigo-500 to-purple-500",
      delay: 1.2,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop&crop=center"
    }
  ];

  return (
    <section className="py-32 bg-black relative overflow-hidden min-h-screen">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600 rounded-full opacity-5"
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.3, 1],
            x: [-30, 30, -30],
            y: [-20, 20, -20]
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-red-500 rounded-full opacity-5"
          animate={{ 
            rotate: [360, 0],
            scale: [1.3, 1, 1.3],
            x: [30, -30, 30],
            y: [20, -20, 20]
          }}
          transition={{ 
            duration: 15, 
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3
          }}
        />
        
        {/* Floating particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-red-500 rounded-full opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-10, -20, -10],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Central Hub Title */}
        <motion.div 
          className="text-center mb-20 relative"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <motion.h2 
            className="text-6xl font-black mb-8 relative"
            style={{
              background: "linear-gradient(45deg, #ef4444, #dc2626, #b91c1c, #ef4444)",
              backgroundSize: "400% 400%",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}
            animate={{
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            Our Core Services
          </motion.h2>
          
          <motion.p 
            className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            A comprehensive ecosystem designed to elevate your music career from creation to global success
          </motion.p>

          {/* Central pulse point */}
          <motion.div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-red-600 rounded-full"
            animate={{
              scale: [1, 2.5, 1],
              opacity: [0.8, 0.3, 0.8]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          {/* Orbital rings */}
          {[1, 2, 3].map((ring, index) => (
            <motion.div
              key={ring}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border border-red-600/20 rounded-full"
              style={{
                width: `${150 + ring * 50}px`,
                height: `${150 + ring * 50}px`
              }}
              animate={{ rotate: 360 }}
              transition={{
                duration: 10 + ring * 5,
                repeat: Infinity,
                ease: "linear"
              }}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
            />
          ))}
        </motion.div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full px-4">
          {coreServices.map((service, index) => (
            <motion.div
              key={index}
              className="group relative"
              initial={{ 
                opacity: 0, 
                scale: 0.8,
                y: 50
              }}
              whileInView={{ 
                opacity: 1, 
                scale: 1,
                y: 0
              }}
              transition={{ 
                delay: service.delay,
                duration: 0.8,
                ease: "easeOut"
              }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.05,
                y: -10
              }}
            >
              {/* Glowing background effect */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-r ${service.gradient} rounded-3xl blur-2xl opacity-0 group-hover:opacity-30`}
                transition={{ duration: 0.5 }}
              />

              {/* Main card */}
              <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-800 rounded-3xl border border-gray-700 group-hover:border-red-500/60 transition-all duration-500 overflow-hidden h-full">
                
                {/* Hero Image */}
                <div className="relative h-48 overflow-hidden">
                  <motion.img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    initial={{ scale: 1.1, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ delay: service.delay + 0.2, duration: 0.8 }}
                  />
                  
                  {/* Image overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Floating icon overlay */}
                  <motion.div
                    className="absolute top-4 right-4 p-3 rounded-full bg-black/50 backdrop-blur-sm"
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    transition={{ delay: service.delay + 0.5, duration: 0.6 }}
                  >
                    <div className={`text-transparent bg-gradient-to-r ${service.gradient} bg-clip-text`}>
                      {service.icon}
                    </div>
                  </motion.div>
                  
                  {/* Title overlay */}
                  <motion.h3 
                    className="absolute bottom-4 left-4 text-2xl font-bold text-white group-hover:text-red-400 transition-colors duration-300"
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: service.delay + 0.3, duration: 0.6 }}
                  >
                    {service.title}
                  </motion.h3>
                </div>

                {/* Content Section */}
                <div className="p-8">
                  <motion.p 
                    className="text-gray-400 leading-relaxed mb-6 group-hover:text-gray-300 transition-colors duration-300"
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: service.delay + 0.4, duration: 0.6 }}
                  >
                    {service.description}
                  </motion.p>

                  {/* Feature list */}
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <motion.li 
                        key={featureIndex}
                        className="flex items-center text-sm text-gray-500 group-hover:text-gray-400 transition-colors duration-300"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: service.delay + 0.5 + featureIndex * 0.1, duration: 0.4 }}
                      >
                        <div className="w-3 h-3 bg-red-600 rounded-full mr-4 opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Animated corner accents */}
                <div className="absolute top-3 right-3 w-6 h-6 bg-red-600 rotate-45 opacity-40 group-hover:opacity-100 group-hover:rotate-180 transition-all duration-500 z-10" />
                <div className="absolute bottom-3 left-3 w-4 h-4 bg-red-500 rounded-full opacity-30 group-hover:opacity-80 group-hover:scale-125 transition-all duration-500 z-10" />

                {/* Interactive overlay pattern */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500">
                  <div className="w-full h-full bg-gradient-to-br from-red-600 to-transparent rounded-3xl" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating accent particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`service-particle-${i}`}
            className="absolute w-1 h-1 bg-red-500 rounded-full opacity-40"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${20 + Math.random() * 60}%`,
            }}
            animate={{
              y: [-5, -25, -5],
              x: [-3, 3, -3],
              opacity: [0.4, 0.8, 0.4],
              scale: [1, 1.5, 1]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default function Home() {
  return (
    <div className="bg-black min-h-screen">
      <Hero />
      
      <ServicesSection />

      {/* CTA Section */}
      <motion.section 
        className="py-20 bg-gradient-to-r from-red-600 to-red-700 relative overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-red-500/20 to-transparent"
            animate={{ x: [-100, 100, -100] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
        </div>

        <div className="max-w-4xl mx-auto text-center px-6 relative z-10">
          <motion.h2 
            className="text-5xl font-black text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Ready to Launch Your Music?
          </motion.h2>
          
          <motion.p 
            className="text-xl text-red-100 mb-8 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Join thousands of artists who have chosen HunterDigital.tv to distribute, 
            promote, and monetize their music worldwide.
          </motion.p>

          <motion.button
            className="bg-white text-red-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors duration-300 flex items-center space-x-2 mx-auto"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Start Your Journey</span>
            <ArrowRight size={20} />
          </motion.button>
        </div>
      </motion.section>
    </div>
  );
}