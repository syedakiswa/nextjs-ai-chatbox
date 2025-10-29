"use client";
import React, { useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full sticky top-0 left-0 bg-transparent backdrop-blur-md z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="logo">
          <h2 className="text-white font-extrabold text-2xl tracking-tight">
            &lt;syeda
            <span className="text-purple-500">kiswa</span>/&gt;
          </h2>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-6">
          <li>
            <a
              href="https://www.linkedin.com/in/sayeda-kiswa-9a568233b"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform"
            >
              <Image width={50} height={50} src="/linkedin.png" alt="LinkedIn" />
            </a>
          </li>
          <li>
            <a
              href="https://github.com/syedakiswa"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform"
            >
              <Image width={28} height={28} src="/github.png" alt="GitHub" />
            </a>
          </li>
          <li>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=syedakiswa710@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform"
            >
              <Image width={28} height={28} src="/gmail.png" alt="Gmail" />
            </a>
          </li>
        </ul>

        {/* Hamburger Icon (Mobile) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white focus:outline-none"
        >
          {isOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0f0f0f]/90 backdrop-blur-md px-6 pb-4">
          <ul className="flex flex-col items-center gap-4 mt-2">
            <li>
              <a
                href="https://www.linkedin.com/in/sayeda-kiswa-9a568233b"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform"
              >
                <Image width={50} height={50} src="/linkedin.png" alt="LinkedIn" />
              </a>
            </li>
            <li>
              <a
                href="https://github.com/syedakiswa"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform"
              >
                <Image width={30} height={30} src="/github.png" alt="GitHub" />
              </a>
            </li>
            <li>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=syedakiswa710@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform"
              >
                <Image width={30} height={30} src="/gmail.png" alt="Gmail" />
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
