"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Briefcase,
  GraduationCap,
  Rocket,
} from "lucide-react";

const stats = [
  {
    icon: <Code2 size={28} />,
    number: "6+",
    title: "Projects",
  },
  {
    icon: <Briefcase size={28} />,
    number: "6 Months",
    title: "Internship",
  },
  {
    icon: <GraduationCap size={28} />,
    number: "8.82",
    title: "CGPA",
  },
  {
    icon: <Rocket size={28} />,
    number: "2026",
    title: "Graduate",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-28 bg-[#020617] overflow-hidden"
    >
      {/* Glow */}
      <div className="absolute -top-40 left-0 w-96 h-96 bg-cyan-500/10 blur-[150px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/10 blur-[150px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <span className="text-cyan-400 uppercase tracking-[6px] text-sm font-semibold">
            About Me
          </span>

          <h2 className="text-5xl md:text-6xl font-bold mt-4 leading-tight text-white">
            Passionate Full Stack
            <span className="block text-cyan-400 mt-2">
              Web Developer
            </span>
          </h2>

          <p className="mt-8 text-gray-300 text-lg leading-relaxed">
            I'm <span className="text-white font-semibold">Ajit Jadhav</span>,
            a Full-Stack Web Developer with hands-on experience building scalable, 
            responsive, and high-performance web applications.
            <br /><br />
            I specialize in React.js, Next.js, Node.js, and MySQL. During my internship 
            at YCIS OIT, I delivered multiple real-world projects and developed an AI-powered 
            chatbot using NLP and the Gemini API. 
            <br /><br />
            I enjoy solving real-world problems, writing clean code, and creating modern 
            user experiences that combine performance with elegant design.
          </p>

          <div className="flex flex-wrap gap-3 mt-10">
            {[
              "React.js",
              "Next.js",
              "Node.js",
              "Express.js",
              "MySQL",
              "MongoDB",
              "FastAPI",
              "Python",
              "Tailwind CSS",
            ].map((item) => (
              <motion.span
                whileHover={{ scale: 1.05, backgroundColor: "rgba(6, 182, 212, 0.2)" }}
                key={item}
                className="px-5 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 transition-colors cursor-default"
              >
                {item}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", staggerChildren: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-6"
        >
          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{
                y: -10,
                scale: 1.05,
                boxShadow: "0 20px 40px -15px rgba(6,182,212,0.3)"
              }}
              className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 text-center transition-all duration-300"
            >
              <div className="text-cyan-400 flex justify-center mb-5 drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]">
                {item.icon}
              </div>

              <h3 className="text-4xl font-extrabold text-white">
                {item.number}
              </h3>

              <p className="text-gray-400 mt-2 font-medium tracking-wider text-sm uppercase">
                {item.title}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}