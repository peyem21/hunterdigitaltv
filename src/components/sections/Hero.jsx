import React from "react"
import { motion } from "framer-motion"; 
import MusicBars from "../components/animinations/MusicBars";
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
  Award
} from 'lucide-react'

export default function Hero(){
  return (
    <section id="home" className="min-h-screen flex items-center justify-center text-center relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-6 text-gradient"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Your Digital Music Partner
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Professional music distribution, digital marketing, and artist development services. 
            Empowering musicians with cutting-edge digital solutions worldwide.
          </motion.p>
        </motion.div>
        
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.a
            href="#services"
            className="bg-gradient-to-r from-red to-red-light text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl hover:shadow-red/40 min-w-[200px] flex items-center justify-center gap-2"
            whileHover={{ y: -4, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Play size={20} />
            Explore Services
          </motion.a>
          <motion.a
            href="#contact"
            className="border-2 border-red text-white hover:bg-red hover:text-white px-8 py-4 rounded-full font-bold text-lg min-w-[200px] flex items-center justify-center gap-2"
            whileHover={{ y: -4, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Users size={20} />
            Partner With Us
          </motion.a>
        </motion.div>

        <MusicBars />
      </div>
    </section>
  )
}