'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  const scrollToNext = () => {
    const nextSection = document.getElementById('work') || document.getElementById('about-intro');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative w-full h-screen min-h-[640px] max-h-[1100px] flex flex-col justify-between bg-[#FAF8F5] text-[#18181B] px-6 sm:px-12 lg:px-16 pt-6 sm:pt-8 pb-6 sm:pb-8 overflow-hidden select-none"
    >
      {/* 1. TOP EDITORIAL STATUS BAR */}
      <div className="relative z-10 w-full flex items-center justify-between text-xs font-mono text-black/60 pt-2 border-b border-black/10 pb-4">
        {/* Left: Year + Horizontal Line */}
        <div className="flex items-center gap-4">
          <span className="text-black/80 font-medium">2026</span>
          <span className="w-28 sm:w-48 lg:w-64 h-[1px] bg-black/25" />
        </div>

        {/* Center: Curriculum Vitae */}
        <div className="text-[11px] uppercase tracking-[0.22em] text-black/60 font-sans hidden sm:block">
          Curriculum Vitae
        </div>

        {/* Right: Name + Handwritten "cover" */}
        <div className="flex items-center gap-2 text-black/80">
          <span className="font-sans text-xs">Prathmesh Bhilare</span>
          <span className="font-handwritten text-[#858BFF] text-lg sm:text-xl italic font-normal">
            cover
          </span>
        </div>
      </div>

      {/* 2. CENTERPIECE: MASSIVE "PORTFOLIO" WITH EXACT MARGINALIA ANNOTATIONS */}
      <div className="relative z-10 w-full my-auto flex flex-col items-center justify-center">
        <div className="relative inline-block w-full max-w-[1360px] text-center">

          {/* Master Heading: "Portfolio" */}
          <div className="relative inline-flex items-baseline justify-center">
            
            {/* Letters "Portfol" */}
            <span
              className="font-serif font-normal text-[#18181B] tracking-[-0.03em] leading-[0.88] select-none"
              style={{ fontSize: 'clamp(5rem, 17.5vw, 18.5rem)' }}
            >
              Portfol
            </span>

            {/* Letters "io" with Slanted Hand-Drawn Oval Loop */}
            <span className="relative inline-block">
              <span
                className="font-serif font-normal text-[#18181B] tracking-[-0.03em] leading-[0.88] select-none"
                style={{ fontSize: 'clamp(5rem, 17.5vw, 18.5rem)' }}
              >
                io
              </span>

              {/* Tilted Hand-Drawn Periwinkle Oval encircling "io" */}
              <div className="absolute -inset-x-3 sm:-inset-x-6 lg:-inset-x-8 -inset-y-4 sm:-inset-y-8 lg:-inset-y-10 pointer-events-none -rotate-[22deg]">
                <svg
                  viewBox="0 0 180 120"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M 24 60 C 18 28, 50 10, 96 12 C 146 14, 170 36, 166 65 C 160 94, 126 110, 78 108 C 32 106, 14 84, 20 56 C 24 38, 58 18, 102 16"
                    stroke="#858BFF"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  />
                </svg>
              </div>
            </span>

            {/* --- OVERLAY ANNOTATIONS --- */}

            {/* A) Handwritten Signature: "Prathmesh Bhilare" */}
            <motion.div
              initial={{ opacity: 0, y: -10, rotate: -14 }}
              animate={{ opacity: 1, y: 0, rotate: -9 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -top-[32%] sm:-top-[38%] lg:-top-[42%] right-[2%] sm:right-[6%] lg:right-[9%] pointer-events-none select-none z-20"
            >
              <span className="font-handwritten text-[#858BFF] text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-normal tracking-tight whitespace-nowrap">
                Prathmesh Bhilare
              </span>
            </motion.div>

            {/* B) Hand-Drawn Arrow Swooping Down-Left from Name towards "f" */}
            <div className="absolute top-[8%] sm:top-[12%] right-[20%] sm:right-[24%] lg:right-[26%] w-16 sm:w-24 lg:w-32 h-14 sm:h-20 pointer-events-none z-20">
              <svg
                viewBox="0 0 90 70"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
                aria-hidden="true"
              >
                <motion.path
                  d="M 82 8 C 60 24, 38 42, 14 58 M 14 58 L 10 42 M 14 58 L 30 54"
                  stroke="#858BFF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>
            </div>

            {/* C) Diagonal Hand-Drawn Slash Across the Middle of "Portfolio" */}
            <div className="absolute inset-0 w-full h-full pointer-events-none z-10">
              <svg
                viewBox="0 0 1000 300"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M 260 40 C 400 110, 540 180, 680 250"
                  stroke="#858BFF"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
              </svg>
            </div>

          </div>

          {/* D) Pill Role Badge Below "io": "UX/UI Designer" / "Full-stack Developer" */}
          <div className="w-full flex justify-end pr-[4%] sm:pr-[8%] lg:pr-[10%] mt-3 sm:mt-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="relative inline-block"
            >
              {/* Clean Pill Container */}
              <div className="px-4 sm:px-6 py-1.5 sm:py-2 rounded-full border border-black/30 bg-transparent text-xs sm:text-sm font-sans font-normal text-black/85 tracking-wide shadow-none select-none">
                Full-stack Developer
              </div>

              {/* Hand-Drawn Periwinkle Loop Sketched Around the Pill */}
              <div className="absolute -inset-x-3 sm:-inset-x-4 -inset-y-2 pointer-events-none">
                <svg
                  viewBox="0 0 200 60"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M 20 30 C 14 14, 60 8, 110 8 C 165 8, 194 16, 190 32 C 186 48, 142 54, 90 54 C 36 54, 12 44, 16 28 C 20 16, 65 10, 115 11"
                    stroke="#858BFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  />
                </svg>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* 3. BOTTOM ROW: LOCATION, HANDWRITTEN "SCROLL" + WAVY ARROW, CURRICULUM VITAE */}
      <div className="relative z-10 w-full flex items-end justify-between text-xs text-black/60 pb-2">
        
        {/* Left: Location & Year */}
        <div className="font-sans text-xs text-black/60 font-light">
          India — 2026
        </div>

        {/* Center: Handwritten "scroll" with Vertical Wavy Arrow */}
        <button
          type="button"
          onClick={scrollToNext}
          className="flex flex-col items-center justify-center cursor-pointer group focus:outline-none"
          aria-label="Scroll to next section"
        >
          <span className="font-handwritten text-[#858BFF] text-xl sm:text-2xl font-normal group-hover:scale-105 transition-transform">
            scroll
          </span>
          
          {/* Vertical Squiggly / Wavy Arrow */}
          <div className="w-5 h-9 mt-0.5 text-[#858BFF] group-hover:translate-y-1 transition-transform">
            <svg
              viewBox="0 0 24 44"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
              aria-hidden="true"
            >
              <path
                d="M12 2C15 8 9 14 13 20C17 26 11 32 12 37M12 37L7 30M12 37L17 30"
                stroke="#858BFF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </button>

        {/* Right: Curriculum Vitae */}
        <div className="text-[11px] uppercase tracking-[0.2em] font-sans text-black/50 hidden sm:block">
          Curriculum Vitae
        </div>

      </div>
    </section>
  );
}
