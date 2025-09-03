import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, Music, Headphones } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Simulate Link component for demo (replace with actual react-router-dom Link)
  const Link = ({ to, children, ...props }) => (
    <a href={to} {...props}>{children}</a>
  );

  const navItems = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/services", label: "Services" },
    // { to: "/pricing", label: "Pricing" },
    { to: "/blog", label: "Blog" },
    { to: "/contact", label: "Contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headerVariants = {
    initial: { 
      backgroundColor: "rgba(0, 0, 0, 0.8)",
      backdropFilter: "blur(10px)"
    },
    scrolled: { 
      backgroundColor: "rgba(0, 0, 0, 0.95)",
      backdropFilter: "blur(20px)"
    }
  };

  const logoVariants = {
    initial: { scale: 1 },
    hover: { 
      scale: 1.05,
      transition: { duration: 0.3, ease: "easeOut" }
    },
    tap: { scale: 0.95 }
  };

  const navItemVariants = {
    initial: { 
      opacity: 0, 
      y: -20 
    },
    animate: (index) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.1 + 0.3,
        ease: "easeOut"
      }
    }),
    hover: {
      y: -2,
      transition: { duration: 0.2 }
    }
  };

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    open: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.3,
        ease: "easeOut",
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const mobileItemVariants = {
    closed: { opacity: 0, x: -20 },
    open: { opacity: 1, x: 0 }
  };

  return (
    <>
      <motion.header
        className="fixed w-full z-50 border-b border-red-600/20"
        variants={headerVariants}
        initial="initial"
        animate={isScrolled ? "scrolled" : "initial"}
        style={{
          backgroundColor: isScrolled ? "rgba(0, 0, 0, 0.95)" : "rgba(0, 0, 0, 0.8)",
          backdropFilter: isScrolled ? "blur(20px)" : "blur(10px)"
        }}
      >
        {/* Animated top border */}
        <motion.div
          className="absolute top-0 left-0 h-0.5 bg-gradient-to-r from-red-600 via-red-500 to-red-600"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
        />

        <nav className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center relative">
          {/* Logo */}
          <motion.div
            variants={logoVariants}
            initial="initial"
            whileHover="hover"
            whileTap="tap"
            className="flex items-center space-x-2 cursor-pointer"
          >
            <motion.div
              className="relative"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              <Music className="text-red-600" size={28} />
              <motion.div
                className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [1, 0.7, 1]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
            
            <motion.span
              className="text-2xl font-black"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{
                background: "linear-gradient(45deg, #ef4444, #dc2626, #b91c1c, #ef4444)",
                backgroundSize: "300% 300%",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}
            >
              HunterDigital.tv
            </motion.span>
          </motion.div>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex space-x-8 items-center">
            {navItems.map((item, index) => (
              <motion.li
                key={item.to}
                variants={navItemVariants}
                initial="initial"
                animate="animate"
                whileHover="hover"
                custom={index}
              >
                <Link 
                  to={item.to} 
                  className="relative text-white font-medium group transition-colors duration-300 hover:text-red-400"
                >
                  {item.label}
                  
                  {/* Hover underline effect */}
                  <motion.span
                    className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-red-500 to-red-600 origin-left"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  
                  {/* Glowing dot effect */}
                  <motion.span
                    className="absolute -top-2 left-1/2 w-1 h-1 bg-red-500 rounded-full opacity-0"
                    whileHover={{ 
                      opacity: 1, 
                      scale: [1, 1.5, 1],
                      y: [-2, -4, -2]
                    }}
                    transition={{ 
                      opacity: { duration: 0.2 },
                      scale: { duration: 0.6, repeat: Infinity },
                      y: { duration: 0.6, repeat: Infinity }
                    }}
                  />
                </Link>
              </motion.li>
            ))}
            
            {/* CTA Button */}
            <motion.li
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <motion.button
                className="relative bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-2 rounded-full font-semibold overflow-hidden group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-600 opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.3 }}
                />
                <span className="relative flex items-center space-x-2">
                  <Headphones size={16} />
                  <span>Get Started</span>
                </span>
              </motion.button>
            </motion.li>
          </ul>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden text-white p-2 rounded-lg hover:bg-red-600/20 transition-colors duration-300"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <motion.div
              animate={{ rotate: isMobileMenuOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.div>
          </motion.button>
        </nav>

        {/* Mobile Menu */}
        <motion.div
          className="md:hidden overflow-hidden bg-black/95 backdrop-blur-lg border-t border-red-600/20"
          variants={mobileMenuVariants}
          initial="closed"
          animate={isMobileMenuOpen ? "open" : "closed"}
        >
          <motion.div className="px-4 py-6 space-y-4">
            {navItems.map((item, index) => (
              <motion.div
                key={item.to}
                variants={mobileItemVariants}
              >
                <Link
                  to={item.to}
                  className="block text-white hover:text-red-400 font-medium py-2 transition-colors duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
            
            <motion.div
              variants={mobileItemVariants}
              className="pt-4 border-t border-red-600/20"
            >
              <motion.button
                className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-3 rounded-full font-semibold flex items-center justify-center space-x-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Headphones size={16} />
                <span>Get Started</span>
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.header>

      {/* Floating music notes */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`note-${i}`}
          className="fixed w-2 h-2 bg-red-500 rounded-full opacity-20 pointer-events-none z-40"
          style={{
            right: `${20 + i * 15}%`,
            top: `${80 + i * 5}px`,
          }}
          animate={{
            y: [-5, -15, -5],
            opacity: [0.2, 0.5, 0.2],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 2 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.3,
            ease: "easeInOut"
          }}
        />
      ))}
    </>
  );
}