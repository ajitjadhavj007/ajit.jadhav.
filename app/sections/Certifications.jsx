"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { X, Award, ExternalLink, ChevronUp, ChevronDown } from "lucide-react";

const certificates = [
  { title: "React.js for Beginners", image: "/certificates/react.png", color: "from-cyan-500 to-blue-500" },
  { title: "Linux and Cloud Computing for Beginners", image: "/certificates/cloud.jpeg", color: "from-orange-500 to-amber-500" },
  { title: "Power BI Certification", image: "/certificates/powerbi.png", color: "from-blue-500 to-indigo-500" },
  { title: "QHackathon Participation", image: "/certificates/hacthon.png", color: "from-red-500 to-rose-500" },
];

export default function Certifications() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCert, setSelectedCert] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-scroll logic
  useEffect(() => {
    // Pause auto-scroll if hovering over the slider or if modal is open
    if (isHovered || selectedCert) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % certificates.length);
    }, 4000); // 4 seconds per slide

    return () => clearInterval(interval);
  }, [isHovered, selectedCert]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % certificates.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + certificates.length) % certificates.length);
  };

  const activeCert = certificates[currentIndex];

  return (
    <section id="certifications" className="relative py-28 bg-[#020617] overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-cyan-600/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[8px] text-cyan-400 text-sm font-semibold flex items-center justify-center gap-3">
            <Award size={18} /> Credentials
          </p>
          <h2 className="text-5xl md:text-6xl font-bold text-white mt-4">
            Certifications
          </h2>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto leading-relaxed">
            Continuous learning is my passion. Here is a showcase of the professional certifications and workshops I have completed.
          </p>
        </motion.div>

        {/* Vertical Auto-Scrolling Slider */}
        <div className="relative max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 lg:gap-16">

          {/* Side Progress / Navigation */}
          <div className="flex md:flex-col items-center justify-center md:gap-3 order-last md:order-none mt-6 md:mt-0">
            <button onClick={handlePrev} className="hidden md:block p-2 text-white/50 hover:text-cyan-400 transition-colors">
              <ChevronUp size={28} />
            </button>
            <div className="flex md:flex-col gap-3 my-2">
              {certificates.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`rounded-full transition-all duration-500 ${idx === currentIndex
                    ? "w-8 h-2 md:w-1.5 md:h-12 bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.8)]"
                    : "w-2 h-2 md:w-1.5 md:h-3 bg-white/20 hover:bg-white/50"
                    }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
            <button onClick={handleNext} className="hidden md:block p-2 text-white/50 hover:text-cyan-400 transition-colors">
              <ChevronDown size={28} />
            </button>
          </div>

          {/* Main Slide Container */}
          <div
            className="relative w-full max-w-2xl h-[400px] sm:h-[500px] lg:h-[600px] rounded-3xl overflow-hidden border border-white/10 bg-[#0a0f1e]/50 backdrop-blur-xl shadow-[0_20px_50px_-15px_rgba(6,182,212,0.2)]"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -100 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 w-full h-full flex flex-col group cursor-pointer"
                onClick={() => setSelectedCert(activeCert)}
              >
                {/* Image */}
                <div className="relative w-full h-full p-6 pb-24 flex items-center justify-center">
                  <div className={`absolute inset-0 bg-gradient-to-br ${activeCert.color} opacity-5 mix-blend-screen transition-opacity duration-500 group-hover:opacity-15`} />
                  <img
                    src={activeCert.image}
                    alt={activeCert.title}
                    className="max-w-full max-h-full object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-700 ease-out z-10"
                  />
                </div>

                {/* Bottom Title Overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent pt-12 pb-8 px-8 flex justify-between items-end z-20">
                  <div>
                    <p className="text-cyan-400 text-sm font-bold tracking-widest uppercase mb-1">
                      Certificate {currentIndex + 1} of {certificates.length}
                    </p>
                    <h3 className="text-white font-extrabold text-2xl sm:text-3xl leading-tight">
                      {activeCert.title}
                    </h3>
                  </div>

                  <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-cyan-500 group-hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all duration-300">
                    <ExternalLink size={20} className="group-hover:scale-110 transition-transform" />
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Full Screen Image Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-2xl p-4 md:p-10"
            onClick={() => setSelectedCert(null)}
          >
            <button
              className="absolute top-6 right-6 md:top-10 md:right-10 text-white/50 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-300 backdrop-blur-md z-[110]"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedCert(null);
              }}
            >
              <X size={24} />
            </button>

            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-6xl max-h-[90vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full max-h-[80vh] flex items-center justify-center rounded-2xl overflow-hidden shadow-[0_0_100px_rgba(6,182,212,0.15)]">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="max-w-full max-h-[80vh] object-contain rounded-2xl"
                />
              </div>
              <h3 className="text-white text-3xl font-bold mt-8 text-center tracking-wide">
                {selectedCert.title}
              </h3>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
