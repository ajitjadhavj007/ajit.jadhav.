"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar, MapPin } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      type: "Experience",
      title: "Web Developer Intern",
      organization: "YCIS OIT",
      date: "November 2025 – April 2026",
      location: "Satara, Maharashtra",
      icon: <Briefcase size={24} />,
      points: [
        "Delivered 3+ full-stack projects end-to-end, from requirements gathering to deployment, using React.js, Next.js, Node.js, and PHP.",
        "Designed and implemented secure, normalized database schemas in MySQL and MongoDB, improving query performance and ensuring data integrity.",
        "Wrote clean, maintainable, and testable code while adhering to industry-standard coding practices.",
      ],
      color: "from-cyan-500 to-blue-500",
      shadow: "shadow-cyan-500/20"
    },
    {
      type: "Education",
      title: "Bachelor of Science in Computer Application",
      organization: "K.B.P. University",
      date: "June 2023 – May 2026",
      location: "Satara, Maharashtra",
      icon: <GraduationCap size={24} />,
      points: [
        "Achieved a CGPA of 8.82/10.",
        "Gained comprehensive knowledge in Software Engineering, Data Structures, Algorithms, and Web Development.",
        "Participated actively in technical seminars and hackathons.",
      ],
      color: "from-purple-500 to-pink-500",
      shadow: "shadow-purple-500/20"
    }
  ];

  return (
    <section id="experience" className="relative py-28 bg-[#020617] overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-40 left-0 w-[500px] h-[500px] bg-cyan-600/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[8px] text-cyan-400 text-sm font-semibold">
            My Journey
          </p>
          <h2 className="text-5xl md:text-6xl font-bold text-white mt-4">
            Experience & Education
          </h2>
        </motion.div>

        <div className="space-y-12">
          {experiences.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative"
            >
              <div className={`relative p-8 md:p-10 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden group hover:border-white/20 transition-all duration-500 hover:shadow-[0_0_40px_rgba(6,182,212,0.1)]`} >
                
                {/* Glow layer */}
                <div className={`absolute -inset-1 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-10 transition duration-1000 blur-xl`} />

                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 relative z-10">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-lg ${item.shadow}`}>
                        {item.icon}
                      </div>
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
                        {item.type}
                      </span>
                    </div>

                    <h3 className="text-3xl font-bold text-white mb-2">
                      {item.title}
                    </h3>
                    <h4 className="text-xl font-medium text-cyan-400 mb-6">
                      {item.organization}
                    </h4>

                    <ul className="space-y-3">
                      {item.points.map((point, i) => (
                        <li key={i} className="flex items-start text-gray-300 leading-relaxed">
                          <span className="mr-3 text-cyan-500 mt-1">✦</span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-3 md:items-end mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 border-white/10">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Calendar size={16} className="text-cyan-400" />
                      <span className="text-sm font-medium">{item.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <MapPin size={16} className="text-purple-400" />
                      <span className="text-sm font-medium">{item.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}