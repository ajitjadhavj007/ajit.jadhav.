"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Monitor,
  Database,
  Wrench,
  Globe,
  Terminal,
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: <Monitor size={24} />,
    color: "from-cyan-500 to-blue-500",
    shadow: "shadow-cyan-500/20",
    skills: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: <Globe size={24} />,
    color: "from-violet-500 to-fuchsia-500",
    shadow: "shadow-violet-500/20",
    skills: ["Node.js", "Express.js", "FastAPI", "PHP"],
  },
  {
    title: "Databases",
    icon: <Database size={24} />,
    color: "from-emerald-500 to-green-500",
    shadow: "shadow-emerald-500/20",
    skills: ["MySQL", "MongoDB", "Oracle"],
  },
  {
    title: "Programming",
    icon: <Terminal size={24} />,
    color: "from-amber-500 to-orange-500",
    shadow: "shadow-amber-500/20",
    skills: ["JavaScript", "Python", "Java", "C / C++"],
  },
  {
    title: "CMS / Frameworks",
    icon: <Code2 size={24} />,
    color: "from-pink-500 to-rose-500",
    shadow: "shadow-pink-500/20",
    skills: ["WordPress", "Laravel"],
  },
  {
    title: "Dev Tools",
    icon: <Wrench size={24} />,
    color: "from-blue-500 to-indigo-500",
    shadow: "shadow-blue-500/20",
    skills: ["Git & GitHub", "Postman", "VS Code", "Figma", "Power BI"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-28 bg-[#020617] overflow-hidden"
    >
      {/* Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[8px] text-cyan-400 text-sm font-semibold">
            My Expertise
          </p>
          <h2 className="text-5xl md:text-6xl font-bold text-white mt-4">
            Technical Skills
          </h2>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto leading-relaxed">
            Technologies, frameworks, databases, and tools I use to
            build modern, scalable, and high-performance applications.
          </p>
        </motion.div>

        {/* Grid Layout - Shows all categories simultaneously */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 transition-all duration-500 hover:-translate-y-2 hover:border-white/20 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)]"
            >
              {/* Card Ambient Glow */}
              <div className={`absolute -inset-1 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition duration-500 blur-2xl rounded-3xl`} />
              
              <div className="relative z-10 flex items-center gap-5 mb-8">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center text-white shadow-lg ${category.shadow}`}>
                  {category.icon}
                </div>
                <h3 className="text-2xl font-bold text-white">
                  {category.title}
                </h3>
              </div>

              {/* Skills Badges */}
              <div className="relative z-10 flex flex-wrap gap-3">
                {category.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 text-sm font-medium rounded-full bg-white/5 border border-white/10 text-gray-300 transition-all duration-300 group-hover:bg-white/10 group-hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}