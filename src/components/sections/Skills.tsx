'use client';

import React from 'react';
import { motion } from 'framer-motion';

// Hand-drawn pencil SVG component
function HandDrawnPencil({ className = '', color = '#858BFF' }: { className?: string; color?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5 23L9 22L21 10L17 6L5 18L5 23Z"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 9L18 13"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M5 23L7 20"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Hand-drawn Coffee Mug with rising steam
function HandDrawnCoffeeMug({ className = '', color = '#858BFF' }: { className?: string; color?: string }) {
  return (
    <svg
      viewBox="0 0 60 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Steam lines */}
      <motion.path
        d="M20 12C20 8 23 6 21 2"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.8 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      />
      <motion.path
        d="M27 12C27 7 30 5 28 1"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.8 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.35 }}
      />

      {/* Mug Body */}
      <path
        d="M13 14H35C35 14 36 28 32 31C28 34 19 34 16 31C12 28 13 14 13 14Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Mug Handle */}
      <path
        d="M35 17C40 17 42 24 35 26"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Saucer */}
      <path
        d="M8 35C16 36 32 36 40 35"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

// 5 Core Tool Icons
const toolIcons = [
  {
    name: 'Photoshop / UI',
    label: 'Ps',
    bg: '#001E36',
    textColor: '#38A0FF',
    fontClass: 'font-sans font-bold text-xl sm:text-2xl',
  },
  {
    name: 'Illustrator / Vector',
    label: 'Ai',
    bg: '#330000',
    textColor: '#FF9A00',
    fontClass: 'font-sans font-bold text-xl sm:text-2xl',
  },
  {
    name: 'Figma',
    isFigma: true,
    bg: '#1E1E1E',
  },
  {
    name: 'Frontend & Code',
    label: '</>',
    bg: '#E2455F',
    textColor: '#FFFFFF',
    fontClass: 'font-mono font-bold text-lg sm:text-xl',
  },
  {
    name: 'Backend & Systems',
    label: '{}',
    bg: '#2563EB',
    textColor: '#FFFFFF',
    fontClass: 'font-mono font-bold text-xl sm:text-2xl',
  },
];

// Left column capabilities
const leftCapabilities = [
  'UX & Interaction Design',
  'Design Systems & Tailwind',
  'Next.js & React Architecture',
  'Responsive PWAs & Mobile Web',
  'Information Architecture',
];

// Right column capabilities
const rightCapabilities = [
  'TypeScript Strict Typing',
  'REST & FastAPIs',
  'AI & Vector Search (FAISS)',
  'High-fidelity Prototypes',
  'Performance & Core Web Vitals',
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative w-full bg-[#FAF8F5] text-text-primary py-20 sm:py-28 lg:py-32 border-t border-line overflow-hidden"
    >
      <div className="max-w-editorial mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Top Status Bar (Curriculum Vitae / Skills Header) */}
        <div className="w-full flex items-center justify-between pb-8 sm:pb-12 text-xs font-mono text-black/50 border-b border-black/10">
          <div className="flex items-center gap-4">
            <span className="text-black/70">2026</span>
            <span className="w-24 sm:w-44 h-[1px] bg-black/20" />
          </div>

          <div className="text-[11px] uppercase tracking-[0.22em] text-black/60 font-sans hidden md:block">
            Curriculum Vitae
          </div>

          <div className="flex items-center gap-2 text-black/70">
            <span className="font-sans text-xs">Prathmesh Bhilare</span>
            <span className="font-handwritten text-[#858BFF] text-lg italic">skills</span>
          </div>
        </div>

        {/* Main Grid: Title & Tools on Left, Book Stack on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-12 sm:pt-16 items-start">
          
          {/* Left Column (Span 7): Heading + Tool Icons */}
          <div className="lg:col-span-7 flex flex-col">
            
            {/* Title with Hand-drawn Underline */}
            <div className="relative inline-block mb-10 sm:mb-14">
              <h2
                className="font-serif font-normal text-text-primary tracking-tight leading-none"
                style={{ fontSize: 'clamp(4.5rem, 9vw, 8rem)' }}
              >
                Skills
              </h2>

              {/* Hand-drawn Periwinkle Underline */}
              <div className="w-full max-w-[280px] sm:max-w-[340px] mt-1 sm:mt-2">
                <svg
                  viewBox="0 0 340 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-auto"
                  aria-hidden="true"
                >
                  <path
                    d="M4 14C60 6 180 18 336 9"
                    stroke="#858BFF"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            {/* App Icons Row Encircling Lasso */}
            <div className="relative inline-block py-6 px-4 -ml-4">
              
              {/* Hand-drawn Loop / Lasso SVG surrounding the icons */}
              <div className="absolute inset-0 w-full h-full pointer-events-none -top-1">
                <svg
                  viewBox="0 0 420 110"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M 22 55 C 15 24, 110 12, 230 14 C 340 16, 405 28, 412 55 C 418 80, 355 96, 235 98 C 115 100, 25 90, 18 58 C 12 36, 60 20, 160 16 C 260 12, 380 24, 400 48"
                    stroke="#858BFF"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                  />
                </svg>
              </div>

              {/* 5 App Icon Squircles */}
              <div className="relative z-10 flex items-center gap-3 sm:gap-4 flex-wrap">
                {toolIcons.map((tool, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.08, y: -3 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                    className="w-13 h-13 sm:w-16 sm:h-16 rounded-[18px] sm:rounded-[20px] flex items-center justify-center shadow-[0_6px_18px_rgba(0,0,0,0.12)] cursor-pointer select-none transition-shadow hover:shadow-[0_10px_24px_rgba(0,0,0,0.2)]"
                    style={{ backgroundColor: tool.bg }}
                    title={tool.name}
                  >
                    {tool.isFigma ? (
                      /* Official 5-Color Figma Logo */
                      <svg width="28" height="38" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg" className="scale-75 sm:scale-90">
                        <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
                        <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
                        <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
                        <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
                        <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
                      </svg>
                    ) : (
                      <span className={tool.fontClass} style={{ color: tool.textColor }}>
                        {tool.label}
                      </span>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Handwritten note below icons */}
              <div className="mt-5 pl-2">
                <p className="font-handwritten text-[#858BFF] text-xl sm:text-2xl font-normal">
                  I&apos;m always studying my tools
                </p>
              </div>
            </div>

          </div>

          {/* Right Column (Span 5): Hand-Drawn Book Stack Graphic */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center pt-4 lg:pt-0">
            
            <div className="relative w-full max-w-[340px] flex flex-col items-center">
              
              {/* Handwritten Note + Curved Arrow Above Books */}
              <div className="w-full flex items-end justify-end mb-2 pr-4 sm:pr-8">
                <div className="text-right">
                  <p className="font-handwritten text-[#858BFF] text-xl sm:text-2xl font-normal leading-tight">
                    my books about
                    <br />
                    design &amp; code
                  </p>
                  
                  {/* Curved Arrow Pointing Down to Book Stack */}
                  <div className="w-10 h-10 ml-auto mt-1 mr-2">
                    <svg
                      viewBox="0 0 44 48"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-full h-full"
                      aria-hidden="true"
                    >
                      <path
                        d="M32 4C30 18 24 30 10 38M10 38L6 26M10 38L20 36"
                        stroke="#858BFF"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Steaming Coffee Cup Resting on Top Book */}
              <div className="w-14 h-12 -mb-2 z-10 self-center lg:self-end mr-20 sm:mr-24">
                <HandDrawnCoffeeMug className="w-full h-full" />
              </div>

              {/* The 5 Stacked Books */}
              <div className="w-full flex flex-col items-center space-y-[-2px] relative z-0">
                
                {/* Book 1 (Top): STEAL LIKE AN ARTIST (Dark Charcoal) */}
                <motion.div
                  whileHover={{ scale: 1.02, x: 2 }}
                  transition={{ duration: 0.2 }}
                  className="w-[245px] sm:w-[260px] h-[40px] bg-[#222326] text-white rounded-[4px] border border-[#161719] shadow-[0_4px_10px_rgba(0,0,0,0.18)] flex items-center justify-between px-4 relative select-none"
                >
                  <span className="w-1 h-5 bg-white/20 rounded-full" />
                  <span className="text-[11px] sm:text-[12px] font-sans font-semibold tracking-[0.18em] uppercase text-white/95">
                    STEAL LIKE AN ARTIST
                  </span>
                  <span className="w-1 h-5 bg-white/20 rounded-full" />
                </motion.div>

                {/* Book 2: GRID SYSTEMS (Cream/Off-White) */}
                <motion.div
                  whileHover={{ scale: 1.02, x: -2 }}
                  transition={{ duration: 0.2 }}
                  className="w-[258px] sm:w-[275px] h-[44px] bg-[#FAF8F2] text-[#18181B] rounded-[4px] border border-[#D5D0C5] shadow-[0_4px_10px_rgba(0,0,0,0.08)] flex items-center justify-between px-4 relative select-none"
                >
                  <span className="w-1 h-6 bg-black/15 rounded-full" />
                  <span className="text-[11px] sm:text-[12px] font-sans font-bold tracking-[0.2em] uppercase text-black/90">
                    GRID SYSTEMS
                  </span>
                  <span className="w-1 h-6 bg-black/15 rounded-full" />
                </motion.div>

                {/* Book 3: REFACTORING UI (Mustard Yellow / Ochre) */}
                <motion.div
                  whileHover={{ scale: 1.02, x: 3 }}
                  transition={{ duration: 0.2 }}
                  className="w-[270px] sm:w-[290px] h-[46px] bg-[#E5A93C] text-[#222] rounded-[4px] border border-[#C68D26] shadow-[0_4px_12px_rgba(0,0,0,0.14)] flex items-center justify-between px-4 relative select-none"
                >
                  <span className="w-1.5 h-6 bg-black/20 rounded-full" />
                  <span className="text-[11px] sm:text-[12px] font-sans font-extrabold tracking-[0.16em] uppercase text-[#1B1A17]">
                    REFACTORING UI
                  </span>
                  <span className="w-1.5 h-6 bg-black/20 rounded-full" />
                </motion.div>

                {/* Book 4: DON'T MAKE ME THINK (Navy Blue) */}
                <motion.div
                  whileHover={{ scale: 1.02, x: -3 }}
                  transition={{ duration: 0.2 }}
                  className="w-[264px] sm:w-[282px] h-[44px] bg-[#283C4F] text-white rounded-[4px] border border-[#1B2936] shadow-[0_5px_12px_rgba(0,0,0,0.16)] flex items-center justify-between px-4 relative select-none"
                >
                  <span className="w-1 h-6 bg-white/20 rounded-full" />
                  <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.16em] uppercase text-white/95">
                    DON&apos;T MAKE ME THINK
                  </span>
                  <span className="w-1 h-6 bg-white/20 rounded-full" />
                </motion.div>

                {/* Book 5 (Bottom): THE DESIGN OF EVERYDAY THINGS (Brick Red) */}
                <motion.div
                  whileHover={{ scale: 1.02, x: 2 }}
                  transition={{ duration: 0.2 }}
                  className="w-[280px] sm:w-[305px] h-[48px] bg-[#CE4B43] text-white rounded-[4px] border border-[#AA3831] shadow-[0_6px_16px_rgba(0,0,0,0.2)] flex items-center justify-between px-4 relative select-none"
                >
                  <span className="w-1.5 h-7 bg-white/25 rounded-full" />
                  <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-[0.13em] uppercase text-white/95">
                    THE DESIGN OF EVERYDAY THINGS
                  </span>
                  <span className="w-1.5 h-7 bg-white/25 rounded-full" />
                </motion.div>

              </div>

              {/* Hand-drawn Shelf Line beneath book stack */}
              <div className="w-[300px] sm:w-[330px] mt-2">
                <svg
                  viewBox="0 0 320 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-auto"
                  aria-hidden="true"
                >
                  <path
                    d="M4 8C50 4 180 11 316 7"
                    stroke="#858BFF"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

            </div>

          </div>

        </div>

        {/* Bottom Section: Philosophy Text on Left, 2-Column Skills Checklist on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-16 sm:pt-20 items-start">
          
          {/* Left Column: Descriptive Paragraph & Pencil Annotation */}
          <div className="lg:col-span-5 pr-0 lg:pr-8">
            <p className="font-sans text-base sm:text-lg text-text-primary/80 font-normal leading-relaxed mb-6">
              Understanding and applying visual and interaction design principles, with
              accessibility, clean architecture, and performance as a starting point,
              not a checklist.
            </p>

            {/* Hand-drawn Pencil + Toolkit Note */}
            <div className="flex items-center gap-3 pt-2">
              <HandDrawnPencil className="w-6 h-6 text-[#858BFF] shrink-0" />
              <span className="font-handwritten text-[#858BFF] text-xl sm:text-2xl font-normal">
                there&apos;s plenty more in my toolkit
              </span>
            </div>
          </div>

          {/* Right Column: 2-Column Skills List with Ruled Horizontal Dividers */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-0">
            
            {/* Sub-column 1 */}
            <div className="flex flex-col">
              {leftCapabilities.map((skill, idx) => (
                <div
                  key={idx}
                  className="py-3.5 border-b border-black/10 flex items-center gap-3 group hover:pl-1 transition-all"
                >
                  <span className="text-black/40 group-hover:text-[#858BFF] transition-colors text-sm">
                    •
                  </span>
                  <span className="font-sans text-sm sm:text-base text-text-primary/90 font-normal group-hover:text-black transition-colors">
                    {skill}
                  </span>
                </div>
              ))}
            </div>

            {/* Sub-column 2 */}
            <div className="flex flex-col">
              {rightCapabilities.map((skill, idx) => (
                <div
                  key={idx}
                  className="py-3.5 border-b border-black/10 flex items-center gap-3 group hover:pl-1 transition-all"
                >
                  <span className="text-black/40 group-hover:text-[#858BFF] transition-colors text-sm">
                    •
                  </span>
                  <span className="font-sans text-sm sm:text-base text-text-primary/90 font-normal group-hover:text-black transition-colors">
                    {skill}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

