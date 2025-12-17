"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";

export default function Transition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname} // Ini kuncinya: setiap path berubah, animasi jalan ulang
        initial={{ opacity: 0, y: 20, filter: "blur(10px)" }} // Awal: Transparan, agak turun, blur
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}  // Masuk: Jelas, naik ke posisi asli
        exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}  // Keluar: Hilang ke atas, blur lagi
        transition={{ duration: 0.4, ease: "easeInOut" }}     // Durasi animasi
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}