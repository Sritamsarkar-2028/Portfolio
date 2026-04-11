"use client";

import { motion } from "framer-motion";
import { links } from "@/data/links";

export default function Hero() {
  return (
    <section id="hero" className="flex flex-col items-center justify-center text-center py-24 relative">

      {/* 🔥 Glow Background */}
      <div className="absolute w-72 h-72 bg-blue-500 opacity-20 blur-3xl rounded-full"></div>

      {/* 👤 Profile Image */}
      <motion.img
        src="/profile.png"
        alt="profile"
        className="w-40 h-40 rounded-full border-4 border-gray-800 object-cover relative z-10"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      />

      {/* 👋 Heading */}
      <motion.h1
        className="text-4xl md:text-5xl font-bold mt-6 relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        Hi, I’m <span className="text-blue-400">Sritam Sarkar</span>
      </motion.h1>

      {/* 💡 Subtitle */}
      <motion.p
        className="text-gray-400 mt-3 text-lg relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        I build full-stack web apps, deploy cloud-ready services, and solve complex algorithm challenges with clean code.
      </motion.p>

      {/* 🔗 Buttons */}
      <motion.div
        className="flex gap-4 mt-6 flex-wrap justify-center relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >

        <a
          href={links.resume}
          download
          className="px-6 py-2 bg-white text-black rounded-full hover:scale-105 transition"
        >
          Download Resume
        </a>

        <a
          href="#projects"
          className="px-6 py-2 border border-gray-600 rounded-full hover:scale-105 transition"
        >
          View Projects
        </a>

        <a
          href={links.email}
          target="_blank"
          rel="noreferrer"
          className="px-6 py-2 border border-gray-600 rounded-full hover:scale-105 transition"
        >
          Hire Me
        </a>

      </motion.div>

    </section>
  );
}