import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="px-6 py-20 max-w-5xl mx-auto">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-4xl font-bold text-red-600 mb-6"
      >
        About Us
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="text-gray-300 leading-relaxed"
      >
        HunterDigital.tv is a global music distribution and artist services platform.  
        We empower musicians with tools for growth, from digital distribution to marketing  
        and label services. Our mission is to make every artist’s work heard worldwide.
      </motion.p>
    </section>
  );
}
