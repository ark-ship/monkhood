import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "MonkHood",
  description: "An exclusive collection of 2,222 Monks launching on Robinhood.",
  icons: {
    icon: '/Logo.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-pixel selection:bg-[#d4f90b] selection:text-black antialiased min-h-screen flex flex-col relative">
        
        {/* Navbar */}
        <Navbar />

       
        <main className="relative z-10 p-6 max-w-6xl mx-auto w-full flex-grow">
          {children}
        </main>

         <footer className="py-8 text-center text-gray-600 text-xs uppercase font-mono tracking-widest border-t border-[#222]">
          © 2026 MONKHOOD. ALL RIGHTS RESERVED.
        </footer>

      </body>
    </html>
  );
}