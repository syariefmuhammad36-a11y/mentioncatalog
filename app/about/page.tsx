"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <main className="max-w-4xl mx-auto text-white">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <h1 className="text-5xl font-black text-mention-yellow uppercase">About Us</h1>
        <p className="text-xl text-gray-300 leading-relaxed">
          Mention adalah kolektif kreatif dari SMK TI BAZMA yang berfokus pada visual storytelling. 
          Kami menggabungkan desain, fotografi, dan teknologi untuk menciptakan identitas digital yang kuat.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          
          {/* KARTU VISION - DENGAN EFEK GLOW */}
          <div className="
            p-6 rounded-2xl bg-white/5 
            border border-white/10 
            transition-all duration-300 cursor-default
            
            /* EFEK HOVER BARU DI SINI 👇 */
            hover:border-mention-yellow/80
            hover:shadow-[0_0_30px_rgba(255,255,0,0.3)]
            hover:scale-[1.02]
          ">
            <h3 className="text-2xl font-bold text-mention-yellow mb-2">Vision</h3>
            <p className="text-gray-400">Menjadi inkubator talenta kreatif muda yang siap bersaing di industri digital global.</p>
          </div>

          {/* KARTU MISSION - DENGAN EFEK GLOW */}
          <div className="
            p-6 rounded-2xl bg-white/5 
            border border-white/10 
            transition-all duration-300 cursor-default
            
            /* EFEK HOVER BARU DI SINI 👇 */
            hover:border-mention-yellow/80
            hover:shadow-[0_0_30px_rgba(255,255,0,0.3)]
            hover:scale-[1.02]
          ">
            <h3 className="text-2xl font-bold text-mention-yellow mb-2">Mission</h3>
            <p className="text-gray-400">Menghasilkan karya visual berkualitas tinggi yang berdampak positif bagi komunitas.</p>
          </div>

        </div>
      </motion.div>
    </main>
  );
}