"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-mention-black/80 backdrop-blur-md border-b border-white/10">
      {/* LOGO */}
      <Link href="/" className="text-2xl font-black tracking-tighter text-white">
        MENTION<span className="text-mention-yellow">.</span>
      </Link>
      
      {/* MENU */}
      <div className="flex gap-6 font-bold text-sm">
        <Link 
          href="/" 
          className={pathname === "/" ? "text-mention-yellow" : "text-gray-400 hover:text-white transition-colors"}
        >
          HOME
        </Link>
        <Link 
          href="/about" 
          className={pathname === "/about" ? "text-mention-yellow" : "text-gray-400 hover:text-white transition-colors"}
        >
          ABOUT
        </Link>
        <Link 
          href="/contact" 
          className={pathname === "/contact" ? "text-mention-yellow" : "text-gray-400 hover:text-white transition-colors"}
        >
          CONTACT
        </Link>
      </div>
    </nav>
  );
}