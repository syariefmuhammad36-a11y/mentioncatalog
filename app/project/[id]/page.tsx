"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa";
import { projects } from "@/data/projects"; // Sesuaikan path kalau error, bisa "../../../data/projects"

export default function ProjectDetail() {
  const params = useParams();
  const id = params?.id; // Ambil ID dari URL

  // Cari data project yang cocok sama ID
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return <div className="text-white text-center py-20">Project Not Found :(</div>;
  }

  return (
    <motion.main 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto text-white py-10"
    >
      {/* Tombol Back dengan Hover */}
      <Link 
        href="/" 
        className="inline-flex items-center gap-2 text-gray-400 hover:text-mention-yellow transition-colors mb-8 group"
      >
        <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
        Back to Home
      </Link>

      {/* Konten Project */}
      <div className={`rounded-3xl p-10 md:p-16 mb-8 text-center ${project.color} ${project.textColor}`}>
         <span className="border border-current px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest mb-4 inline-block">
            {project.category}
         </span>
         <h1 className="text-4xl md:text-7xl font-black uppercase mb-4 leading-none">
            {project.title}
         </h1>
      </div>

      <div className="prose prose-invert max-w-none">
        <h3 className="text-2xl font-bold text-mention-yellow mb-4">Project Description</h3>
        <p className="text-xl text-gray-300 leading-relaxed">
          {project.description}
        </p>
        <p className="text-gray-400 mt-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>
    </motion.main>
  );
}