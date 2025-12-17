"use client";
import Link from "next/link";
import { FaInstagram, FaWhatsapp, FaYoutube, FaTiktok } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-white/10 bg-mention-black pt-10 pb-6">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Kiri: Branding & Copyright */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-black text-white tracking-tighter">
            MENTION<span className="text-mention-yellow">.</span>
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            © {currentYear} Mention Creative Agency. <br className="hidden md:block"/>
            All rights reserved. SMK TI BAZMA.
          </p>
        </div>

        {/* Kanan: Social Media Links */}
        <div className="flex gap-4">
          <SocialLink href="#" icon={<FaInstagram />} />
          <SocialLink href="#" icon={<FaTiktok />} />
          <SocialLink href="#" icon={<FaYoutube />} />
          <SocialLink href="#" icon={<FaWhatsapp />} />
        </div>
      </div>
    </footer>
  );
}

// Komponen Kecil untuk Tombol Sosmed biar kodenya rapi
function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <Link 
      href={href} 
      className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-mention-yellow hover:text-black transition-all duration-300 transform hover:-translate-y-1"
    >
      {icon}
    </Link>
  );
}