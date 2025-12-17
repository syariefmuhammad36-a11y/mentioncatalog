"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { projects } from "../data/projects"; // Import data tadi

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto">
      {/* JUDUL */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 mt-4"
      >
        <h1 className="text-5xl md:text-7xl font-black uppercase text-mention-yellow leading-tight tracking-tighter">
          We Create <br /> <span className="text-white italic">Your Identity.</span>
        </h1>
      </motion.div>

      {/* BENTO GRID - DENGAN LOOPING DATA */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:auto-rows-[240px]">
        
        {projects.map((item, index) => (
          <Link 
            href={`/project/${item.id}`} 
            key={item.id}
            className={`
              relative group overflow-hidden rounded-3xl p-6 flex flex-col justify-between transition-all duration-500 ease-out
              ${index === 0 ? "md:col-span-2 md:row-span-2" : "md:col-span-2"} 
              ${item.color} 
              ${item.textColor}

              /* --- INI BAGIAN EFEK GLOW & OUTLINE BARU --- */
              border-2 border-transparent 
              hover:border-mention-yellow/80
              hover:shadow-[0_0_30px_rgba(255,255,0,0.3)]
              hover:scale-[1.02] 
              /* ------------------------------------------ */
            `}
          >
            {/* Background Gelap dikit pas di hover (Opsional, boleh dihapus kalau mau glow doang) */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />

            <div className="relative z-10 flex justify-between items-start">
              <span className="text-xs font-bold uppercase tracking-widest border border-current px-3 py-1 rounded-full opacity-70">
                {item.category}
              </span>
              
              <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center group-hover:rotate-45 group-hover:bg-mention-yellow group-hover:text-black transition-all duration-500">
                <FaArrowRight />
              </div>
            </div>

            <div className="relative z-10 mt-4">
              <h2 className={`font-black uppercase leading-none ${index === 0 ? "text-5xl" : "text-3xl"}`}>
                {item.title}
              </h2>
            </div>
          </Link>
        ))}

      </div>
    </main>
  );
}