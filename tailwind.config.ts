import type { Config } from "tailwindcss";

const config: Config = {
  // BAGIAN INI SAYA UBAH BIAR SESUAI FOLDERMU
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",      // Cari di folder app
    "./components/**/*.{js,ts,jsx,tsx,mdx}", // Cari di folder components (kalau ada di luar)
    "./src/**/*.{js,ts,jsx,tsx,mdx}",      // Jaga-jaga kalau nanti pakai src
  ],
  theme: {
    extend: {
      colors: {
        mention: {
          black: "#070707",
          yellow: "#ffff00",
          dark: "#121212",
        },
      },
    },
  },
  plugins: [],
};
export default config;