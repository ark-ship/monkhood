"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  
  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'WHITELIST', path: '/whitelist' },
    { name: 'SNAPSHOT TOOLS', path: '/snapshot-tools' },
  ];

  return (
    <nav className="sticky top-0 z-40 border-b border-white/5 bg-black/50 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Logo dengan efek glow tipis */}
        <Link href="/" className="text-3xl font-bold uppercase tracking-widest text-white hover:text-[#d4f90b] transition-all duration-300 drop-shadow-[0_0_10px_rgba(212,249,11,0.2)]">
          Monk<span className="text-[#d4f90b]">Hood</span>
        </Link>
        
        <div className="flex gap-8 text-xl">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.name}
                href={link.path}
                className={`relative transition-all duration-300 group ${
                  isActive ? 'text-[#d4f90b]' : 'text-gray-500 hover:text-white'
                }`}
              >
                {/* Efek panah muncul pas di-hover */}
                <span className="absolute -left-4 opacity-0 group-hover:opacity-100 group-hover:text-[#d4f90b] transition-opacity">
                  {'>'}
                </span>
                {link.name}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}