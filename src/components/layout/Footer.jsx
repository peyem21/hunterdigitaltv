import React from "react";
import { motion } from "framer-motion"; 
import { 
  Music, 
  Smartphone, 
  Building2, 
  DollarSign, 
  FileText, 
  GraduationCap,
  Menu,
  X,
  Mail,
  Phone,
  Globe,
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Play,
  Users,
  TrendingUp,
  Award,
  ArrowUp
} from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { icon: <Facebook size={24} />, href: '#', label: 'Facebook' },
    { icon: <Twitter size={24} />, href: '#', label: 'Twitter' },
    { icon: <Instagram size={24} />, href: '#', label: 'Instagram' },
    { icon: <Linkedin size={24} />, href: '#', label: 'LinkedIn' }
  ];

  const services = [
    'Music Distribution',
    'Digital Marketing',
    'Label Services',
    'Monetization',
    'Publishing & Rights',
    'Artist Development'
  ];

  const resources = [
    'Industry Blog',
    'Success Stories',
    'Music Analytics',
    'Press Kit Templates',
    'Release Calendar'
  ];

  const legalLinks = [
    'Privacy Policy',
    'Terms of Service',
    'Cookie Policy',
    'DMCA'
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-black overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-32 -left-32 w-64 h-64 bg-red-600 rounded-full opacity-5"
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, 180, 360] 
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity,
            ease: "linear" 
          }}
        />
        <motion.div
          className="absolute -bottom-16 -right-16 w-48 h-48 bg-red-500 rounded-full opacity-5"
          animate={{ 
            scale: [1.3, 1, 1.3],
            rotate: [360, 180, 0] 
          }}
          transition={{ 
            duration: 15, 
            repeat: Infinity,
            ease: "linear",
            delay: 5 
          }}
        />
        
        {/* Floating particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`footer-particle-${i}`}
            className="absolute w-1 h-1 bg-red-500 rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-10, -20, -10],
              opacity: [0.3, 0.6, 0.3],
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

      {/* Top border accent */}
      <motion.div
        className="h-1 bg-gradient-to-r from-red-600 via-red-500 to-red-600"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        viewport={{ once: true }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <motion.div 
          className="grid md:grid-cols-4 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Company Info */}
          <motion.div className="md:col-span-1" variants={itemVariants}>
            <motion.div 
              className="text-3xl font-black mb-6 relative"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <span 
                className="bg-gradient-to-r from-red-500 via-red-600 to-red-700 bg-clip-text text-transparent"
                style={{
                  background: "linear-gradient(45deg, #ef4444, #dc2626, #b91c1c, #ef4444)",
                  backgroundSize: "300% 300%",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent"
                }}
              >
                HunterDigital.tv
              </span>
            </motion.div>
            
            <motion.p 
              className="text-gray-400 mb-6 leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Your trusted digital music partner. Empowering artists worldwide with 
              cutting-edge digital solutions and industry expertise.
            </motion.p>
            
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="relative group"
                  aria-label={social.label}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + index * 0.1, duration: 0.4 }}
                  whileHover={{ scale: 1.2, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <div className="absolute inset-0 bg-red-600 rounded-full scale-0 group-hover:scale-110 transition-transform duration-300 opacity-20" />
                  <div className="relative text-gray-400 group-hover:text-red-500 transition-colors duration-300 p-2">
                    {social.icon}
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Services */}
          <motion.div variants={itemVariants}>
            <h3 className="text-white font-bold mb-6 text-lg relative">
              Services
              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-red-600 w-8"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              />
            </h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
                >
                  <motion.a 
                    href="#services" 
                    className="text-gray-400 hover:text-red-500 transition-all duration-300 flex items-center group"
                    whileHover={{ x: 5 }}
                  >
                    <span className="w-2 h-2 bg-red-600 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {service}
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div variants={itemVariants}>
            <h3 className="text-white font-bold mb-6 text-lg relative">
              Resources
              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-red-600 w-8"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              />
            </h3>
            <ul className="space-y-3">
              {resources.map((resource, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
                >
                  <motion.a 
                    href="#" 
                    className="text-gray-400 hover:text-red-500 transition-all duration-300 flex items-center group"
                    whileHover={{ x: 5 }}
                  >
                    <span className="w-2 h-2 bg-red-600 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {resource}
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants}>
            <h3 className="text-white font-bold mb-6 text-lg relative">
              Contact
              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-red-600 w-8"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              />
            </h3>
            <ul className="space-y-4">
              {[
                { icon: <Mail size={18} />, text: 'info@hunterdigital.tv' },
                { icon: <Phone size={18} />, text: '+234-8***********' },
                { icon: <Globe size={18} />, text: 'Available Worldwide' },
                { icon: <Clock size={18} />, text: '24/7 Artist Support' }
              ].map((contact, index) => (
                <motion.li 
                  key={index}
                  className="flex items-center group cursor-pointer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
                  whileHover={{ x: 5 }}
                >
                  <span className="text-red-500 mr-3 group-hover:scale-110 transition-transform duration-300">
                    {contact.icon}
                  </span>
                  <span className="text-gray-400 group-hover:text-white transition-colors duration-300">
                    {contact.text}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom Footer */}
        <motion.div 
          className="border-t border-red-600/30 pt-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <motion.p 
              className="text-gray-400 mb-4 md:mb-0 text-center md:text-left"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
            >
              &copy; 2025 HunterDigital.tv. All rights reserved. Empowering digital music careers worldwide.
            </motion.p>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              {legalLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="text-gray-500 hover:text-red-500 transition-colors duration-300"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.3 + index * 0.1, duration: 0.4 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {link}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll to top button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-red-600 to-red-700 text-white p-3 rounded-full shadow-lg hover:shadow-red-600/50 z-20"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9 }}
        transition={{ duration: 0.3 }}
      >
        <ArrowUp size={20} />
      </motion.button>
    </footer>
  );
}