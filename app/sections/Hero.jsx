"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section
      id="start"
      className="relative min-h-screen overflow-hidden flex items-center pt-20"
    >
      {/* Background Gradients & Effects */}
      <div className="absolute inset-0 bg-[#020617]" />

      {/* Animated Mesh Gradient blobs */}
      <motion.div
        className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-cyan-600/20 blur-[120px] rounded-full pointer-events-none mix-blend-screen"
        animate={{
          x: [0, 50, -50, 0],
          y: [0, -50, 50, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-[10%] right-[20%] w-[600px] h-[600px] bg-purple-600/20 blur-[150px] rounded-full pointer-events-none mix-blend-screen"
        animate={{
          x: [0, -50, 50, 0],
          y: [0, 50, -50, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* Mouse Follow Glow */}
      <motion.div
        className="absolute w-[400px] h-[400px] bg-blue-500/10 blur-[100px] rounded-full pointer-events-none hidden md:block"
        animate={{
          x: mousePosition.x - 200,
          y: mousePosition.y - 200,
        }}
        transition={{ type: "tween", ease: "easeOut", duration: 0.5 }}
      />

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-6 w-full relative z-20 grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Side: Text */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-left"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="inline-block mb-6">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-md">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
              </span>
              <span className="text-cyan-300 text-sm font-medium tracking-wide">Available for Work</span>
            </div>
          </motion.div>

          {/* Name */}
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold leading-[1.1] tracking-tight text-white mb-6">
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-gradient-x">
              Ajit Jadhav
            </span>
          </motion.h1>

          {/* Role */}
          <motion.h2 variants={itemVariants} className="text-2xl md:text-3xl font-light text-gray-300 mb-6">
            Full-Stack Web Developer
          </motion.h2>

          {/* Description */}
          <motion.p variants={itemVariants} className="text-gray-400 text-lg leading-relaxed max-w-xl mb-10">
            I craft responsive, high-performance web applications using React.js, Next.js, and Node.js.
            Passionate about building scalable architectures and integrating AI technologies for innovative user experiences.
          </motion.p>

          {/* Action Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-5">
            <a
              href="/certificates/resume.pdf"
              download
              className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)]"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
              <span className="relative flex items-center gap-2">
                Download Resume
                <svg className="w-5 h-5 group-hover:translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
              </span>
            </a>

            <a
              href="#projects"
              className="px-8 py-4 rounded-xl border border-white/20 bg-white/5 backdrop-blur-md text-white font-semibold hover:bg-white/10 hover:border-white/40 transition-all duration-300 hover:scale-105"
            >
              View Projects
            </a>
          </motion.div>
        </motion.div>

        {/* Right Side: Visual/Abstract Graphic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
          className="relative flex justify-center items-center h-full mt-12 lg:mt-0"
        >
          {/* Glass Card with Profile Image */}
          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-full max-w-md aspect-square rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-2xl shadow-2xl overflow-hidden group"
          >
            {/* Profile Image */}
            {/* NOTE: Make sure you have a 'profile.jpg' or 'profile.png' in your 'public' folder! */}
            <img
              src="/profile4.png"
              alt="Ajit Jadhav"
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
              onError={(e) => {
                e.target.src = "https://ui-avatars.com/api/?name=Ajit+Jadhav&size=512&background=020617&color=06b6d4";
              }}
            />
            {/* Inner Overlay for Text Contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/20 to-transparent pointer-events-none" />

            {/* Experience overlay */}
            <div className="absolute top-6 right-6 bg-black/50 backdrop-blur-md border border-white/10 px-4 py-2 rounded-2xl flex items-center gap-3 shadow-xl">
              <span className="text-cyan-400 font-bold text-2xl">6+</span>
              <span className="text-gray-300 text-sm leading-tight font-medium">Months<br />Experience</span>
            </div>

            {/* Tech Stack Floating Pills inside Card */}
            <div className="absolute bottom-6 left-6 right-6 z-10 flex flex-wrap gap-2">
              {["React.js", "Next.js", "Node.js", "MySQL", "MongoDB", "AI / Gemini"].map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + (i * 0.1) }}
                  className="px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-xs font-medium text-gray-200 shadow-lg backdrop-blur-md hover:bg-cyan-500/20 transition-colors"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Decorative Elements */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute -top-10 -right-10 w-32 h-32 border border-cyan-500/20 rounded-full border-dashed"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-10 -left-10 w-48 h-48 border border-purple-500/20 rounded-full border-dashed"
          />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 hover:text-cyan-400 transition-colors duration-300"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
            ease: "easeInOut"
          }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs tracking-widest uppercase font-medium">Scroll</span>
          <ChevronDown size={24} />
        </motion.div>
      </motion.a>
    </section>
  );
}