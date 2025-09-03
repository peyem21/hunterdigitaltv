import React from "react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="px-6 py-20 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-red-600 text-center mb-12">Contact Us</h1>
      <motion.form
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-gray-900 p-8 rounded-2xl shadow-lg space-y-6"
      >
        <input type="text" placeholder="Your Name" className="w-full p-3 rounded-lg bg-black text-white border border-gray-700" />
        <input type="email" placeholder="Your Email" className="w-full p-3 rounded-lg bg-black text-white border border-gray-700" />
        <textarea rows="5" placeholder="Message" className="w-full p-3 rounded-lg bg-black text-white border border-gray-700"></textarea>
        <button className="w-full py-3 bg-red-600 rounded-lg font-bold hover:bg-red-700 transition">
          Send Message
        </button>
      </motion.form>
    </section>
  );
}
