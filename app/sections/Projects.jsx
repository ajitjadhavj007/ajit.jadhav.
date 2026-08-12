"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
} from "lucide-react";

const projects = [
  {
    title: "AI-Powered Chatbot for College Website",
    description:
      "Developed an AI-powered chatbot for college websites to assist students, faculty, and visitors with information retrieval and support.",
    image: "/projects/chatbot.jpeg",
    tech: ["Next.js", "Python", "MongoDB", "Gemini API"],
    live: "",
    github: "",
  },
  {
    title: "Mentor–Mentee Portal Management System",
    description:
      "Developed a web-based Mentor–Mentee Portal Management System to digitalize student mentoring and academic monitoring processes.",
    image: "/projects/mentoor.png",
    tech: ["Next.js", "Tailwind CSS", "Node.js", "MySQL", "PDF Generator"],
    live: "",
    github: "https://github.com/ajitjadhavj007/mentor_menti_portal",
  },
  {
    title: "Leave Management System",
    description:
      "A web-based Leave Management System designed to simplify employee leave applications, approvals, and tracking with separate Admin and User access.",
    image: "/projects/leave_management.png",
    tech: ["Next.js", "Tailwind CSS", "Node.js", "MongoDb", "python", "nodemailer"],
    live: "",
    github: "",
  },
  {
    title: "CSC College",
    description:
      "College website built with WordPress with SEO optimization and a modern responsive interface.",
    image: "/projects/edu-project1.png",
    tech: ["WordPress", "SEO"],
    live: "https://csc.ac.in",
    github: "",
  },
  {
    title: "YCIS College",
    description:
      "Modern college portal developed for students and faculty with a responsive and user-friendly interface.",
    image: "/projects/edu-project2.png",
    tech: ["Next.js", "Tailwind CSS", "Node.js", "MySQL"],
    live: "https://ycis.ac.in",
    github: "",
  },
];

export default function Projects() {
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((current) => (current + 1) % projects.length);
  };

  const prev = () => {
    setIndex(
      (current) => (current - 1 + projects.length) % projects.length
    );
  };

  const project = projects[index];

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#020617] py-16 sm:py-20 lg:py-24"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-72 w-72 rounded-full bg-cyan-500/10 blur-[100px] sm:h-96 sm:w-96 sm:blur-[140px]" />

      <div className="pointer-events-none absolute -bottom-40 -right-40 h-72 w-72 rounded-full bg-blue-500/10 blur-[100px] sm:h-96 sm:w-96 sm:blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mb-10 text-center sm:mb-14 lg:mb-16">
          <p className="text-xs uppercase tracking-[5px] text-cyan-400 sm:text-sm sm:tracking-[8px]">
            Featured Work
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white sm:mt-4 sm:text-4xl lg:text-5xl">
            Projects
          </h2>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.45 }}
            className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12"
          >
            {/* ================= IMAGE ================= */}
            <div className="w-full min-w-0 rounded-2xl border border-white/10 bg-white/5 p-2.5 backdrop-blur-xl sm:rounded-3xl sm:p-4">

              {/* Browser Header */}
              <div className="flex items-center gap-1.5 rounded-t-xl bg-[#1b1b1b] px-3 py-2.5 sm:gap-2 sm:px-4 sm:py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500 sm:h-3 sm:w-3" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-500 sm:h-3 sm:w-3" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-500 sm:h-3 sm:w-3" />
              </div>

              {/* Image */}
              <div className="relative aspect-video w-full overflow-hidden rounded-b-xl sm:rounded-b-2xl">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-700 hover:scale-105"
                />
              </div>
            </div>

            {/* ================= CONTENT ================= */}
            <div className="flex min-w-0 flex-col">

              {/* Project Number */}
              <span className="text-sm font-medium text-cyan-400 sm:text-lg">
                0{index + 1}/0{projects.length}
              </span>

              {/* Title */}
              <h3 className="mt-3 break-words text-2xl font-bold leading-tight text-white sm:mt-4 sm:text-3xl lg:text-4xl">
                {project.title}
              </h3>

              {/* Description */}
              <p className="mt-4 text-sm leading-7 text-gray-300 sm:mt-6 sm:text-base sm:leading-8">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-3">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1.5 text-xs text-cyan-300 sm:px-4 sm:py-2 sm:text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* ================= BUTTONS ================= */}
              {project.live || project.github ? (
                <div className="mt-8 flex flex-wrap gap-3 sm:mt-10">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-cyan-400 sm:px-6 sm:py-3"
                    >
                      <ExternalLink size={17} />
                      Live Demo
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm text-white transition hover:bg-white/10 sm:px-6 sm:py-3"
                    >
                      <Github size={17} />
                      GitHub
                    </a>
                  )}
                </div>
              ) : null}

              {/* ================= NAVIGATION ================= */}
              <div className="mt-8 flex items-center justify-between sm:mt-12">

                {/* Counter */}
                <div className="text-xs text-gray-500 sm:text-sm">
                  Project {index + 1} of {projects.length}
                </div>

                {/* Arrows */}
                <div className="flex items-center gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous project"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-400 active:scale-95 sm:h-14 sm:w-14"
                  >
                    <ChevronLeft
                      size={20}
                      strokeWidth={1.8}
                      className="sm:h-6 sm:w-6"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next project"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-400 active:scale-95 sm:h-14 sm:w-14"
                  >
                    <ChevronRight
                      size={20}
                      strokeWidth={1.8}
                      className="sm:h-6 sm:w-6"
                    />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Mobile Project Dots */}
        <div className="mt-8 flex justify-center gap-2 lg:hidden">
          {projects.map((_, dotIndex) => (
            <button
              key={dotIndex}
              type="button"
              onClick={() => setIndex(dotIndex)}
              aria-label={`Go to project ${dotIndex + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${index === dotIndex
                ? "w-7 bg-cyan-400"
                : "w-2 bg-white/20"
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}