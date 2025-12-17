"use client";
import { motion } from "framer-motion";
import { FaWhatsapp, FaInstagram, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <main className="max-w-4xl mx-auto text-white">
       <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-mention-dark p-10 rounded-3xl border border-white/10 text-center"
      >
        <h1 className="text-4xl md:text-6xl font-black text-mention-yellow uppercase mb-6">Let's Collaborate</h1>
        <p className="text-gray-400 mb-10 text-lg">
          Punya ide gila? Yuk realisasikan bareng Mention.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <motion.a whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} href="#" className="flex items-center justify-center gap-3 px-8 py-4 bg-green-600 rounded-full font-bold hover:bg-green-500 transition-colors shadow-lg hover:shadow-green-500/20">
            <FaWhatsapp size={24} /> WhatsApp
          </motion.a>
          
          <motion.a whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} href="#" className="flex items-center justify-center gap-3 px-8 py-4 bg-pink-600 rounded-full font-bold hover:bg-pink-500 transition-colors shadow-lg hover:shadow-pink-500/20">
            <FaInstagram size={24} /> Instagram
          </motion.a>
          
          <motion.a whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} href="#" className="flex items-center justify-center gap-3 px-8 py-4 bg-blue-600 rounded-full font-bold hover:bg-blue-500 transition-colors shadow-lg hover:shadow-blue-500/20">
            <FaEnvelope size={24} /> Email Us
          </motion.a>
        </div>
      </motion.div>
    </main>
  );
}