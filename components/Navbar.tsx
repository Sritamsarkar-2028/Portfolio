"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="relative z-10 flex items-center justify-between px-8 py-4 border-b border-gray-800 bg-black/70 backdrop-blur-md">
      <div className="flex items-center gap-3">
        <div className="text-xl font-bold tracking-wide">
          <span className="text-blue-400">Sritam</span>
          <span className="text-white">.dev</span>
        </div>
        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="flex flex-col justify-between w-10 h-10 p-2 text-white rounded-md ring-1 ring-white/10"
        >
          <span className="block h-0.5 w-full bg-white transition-transform duration-200" style={{ transform: menuOpen ? "rotate(45deg) translateY(6px)" : "none" }} />
          <span className={`block h-0.5 w-full bg-white transition-opacity duration-200 ${menuOpen ? "opacity-0" : "opacity-100"}`} />
          <span className="block h-0.5 w-full bg-white transition-transform duration-200" style={{ transform: menuOpen ? "-rotate(45deg) translateY(-6px)" : "none" }} />
        </button>
      </div>

      {menuOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 rounded-b-xl border border-gray-800 bg-black/95 p-4 shadow-xl">
          <a
            href="#skills"
            className="block py-2 text-sm font-medium text-white hover:text-blue-400"
            onClick={() => setMenuOpen(false)}
          >
            Skills
          </a>
          <a
            href="#projects"
            className="block py-2 text-sm font-medium text-white hover:text-blue-400"
            onClick={() => setMenuOpen(false)}
          >
            Projects
          </a>
          <a
            href="#contact"
            className="block py-2 text-sm font-medium text-white hover:text-blue-400"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
