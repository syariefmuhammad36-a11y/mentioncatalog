import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Transition from "./components/Transition";
import Footer from "./components/Footer"; // 1. Import Footer

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mention | Creative Catalog",
  description: "Portofolio Kreatif SMK TI BAZMA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={inter.className}>
        <Navbar />
        
        {/* Main Content dengan Min-Height biar Footer kedorong ke bawah */}
        <div className="pt-24 min-h-screen bg-mention-black flex flex-col">
          
          {/* Konten Utama */}
          <div className="flex-grow px-4 pb-10">
            <Transition>
              {children}
            </Transition>
          </div>

          {/* 2. Pasang Footer disini */}
          <Footer />
          
        </div>
      </body>
    </html>
  );
}