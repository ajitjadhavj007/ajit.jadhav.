"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = ["HOME", "ABOUT", "SKILLS", "PROJECTS", "EXPERIENCE", "CERTIFICATIONS", "CONTACT"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled || isOpen ? "py-4 bg-black/80 backdrop-blur-xl border-b border-white/10 shadow-lg" : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between md:justify-center items-center">
          
          {/* Mobile Logo (only visible on mobile to balance the hamburger menu) */}
          <div className="md:hidden text-cyan-400 font-bold tracking-[4px] text-xl">
            AJIT<span className="text-white">.</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex justify-center gap-6 lg:gap-10 text-xs md:text-sm tracking-[3px] text-white font-medium">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase() === "home" ? "start" : item.toLowerCase()}`}
                className="relative group overflow-hidden"
              >
                <span className="group-hover:text-cyan-400 transition-colors duration-300">
                  {item}
                </span>
                <span className="absolute left-0 bottom-0 w-full h-[2px] bg-cyan-400 -translate-x-[101%] group-hover:translate-x-0 transition-transform duration-300"></span>
              </a>
            ))}
          </div>

          {/* Mobile Toggle Button */}
          <button 
            className="md:hidden text-white p-2 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} className="text-cyan-400" /> : <Menu size={28} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#020617]/95 backdrop-blur-2xl md:hidden pt-24 px-6 flex flex-col gap-6 items-center"
          >
            {navItems.map((item, i) => (
              <motion.a
                key={item}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setIsOpen(false)}
                href={`#${item.toLowerCase() === "home" ? "start" : item.toLowerCase()}`}
                className="text-white text-xl tracking-[4px] font-semibold hover:text-cyan-400 transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}