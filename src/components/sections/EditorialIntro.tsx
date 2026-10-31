'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SketchStar, CurvedArrowRight } from '@/components/HandDrawnAnnotations';

export default function EditorialIntro() {
  return (
    <section
      id="about-intro"
      className="py-24 sm:py-32 bg-bg-secondary text-text-primary border-y border-line overflow-hidden"
    >
      <div className="max-w-editorial mx-auto px-6 sm:px-10 lg:px-14">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Numbered Label & Marginalia Note */}
          <div className="lg:col-span-4 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="font-serif text-lg font-normal text-accent">01</span>
                <span className="w-8 h-[1px] bg-line" />
                <span className="text-xs uppercase tracking-[0.2em] font-sans font-medium text-text-muted">
                  Introduction
                </span>
              </div>

              <div className="relative inline-block mt-4 sm:mt-6">
                <span className="font-handwritten text-accent text-2xl sm:text-3xl font-medium block transform -rotate-3">
                  a little about me &amp; what drives my work ✦
                </span>
                <CurvedArrowRight className="w-12 h-8 text-accent mt-2 ml-4" color="#7D84EF" />
              </div>
            </div>

            <div className="hidden lg:block pt-16">
              <div className="p-5 bg-white border border-line rounded-sm shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                <span className="font-serif text-lg text-text-primary font-medium block mb-1">
                  Prathmesh Bhilare
                </span>
                <p className="text-xs font-sans text-text-muted leading-relaxed">
                  Full-stack Developer specializing in React, Next.js, Python, and AI/ML system integrations.
                </p>
                <div className="mt-3 pt-3 border-t border-line/60 flex items-center justify-between text-[11px] font-mono text-accent">
                  <span>STATUS: AVAILABLE</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Large Editorial Statement & Body */}
          <div className="lg:col-span-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif marginalia-section-title font-normal text-text-primary tracking-tight mb-8 sm:mb-10 text-balance"
            >
              Turning ideas into <br />
              <span className="italic font-normal text-accent underline decoration-accent-coral/40 decoration-wavy decoration-2 underline-offset-8">
                meaningful digital experiences.
              </span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6 text-base sm:text-lg md:text-xl text-text-muted font-sans font-light leading-relaxed max-w-2xl"
            >
              <p>
                I&apos;m <strong className="font-medium text-text-primary">Prathmesh</strong>, a developer working across
                modern web technologies and artificial intelligence. I enjoy building practical digital products,
                solving technical problems, and transforming ideas into usable, polished experiences.
              </p>
              <p>
                Whether architecting high-conversion Progressive Web Apps, engineering real-world export platforms,
                or developing AI fact-verification pipelines, I prioritize clean code, fluid responsive design,
                and business outcomes.
              </p>
            </motion.div>

            {/* Editorial Feature Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 mt-10 border-t border-line">
              <div>
                <span className="font-handwritten text-accent text-xl font-medium block mb-1">
                  01. Intentional Code
                </span>
                <p className="text-xs text-text-muted font-sans leading-relaxed">
                  Clean TypeScript architecture with zero bloated dependencies and complete ownership.
                </p>
              </div>

              <div>
                <span className="font-handwritten text-accent text-xl font-medium block mb-1">
                  02. Tactile Design
                </span>
                <p className="text-xs text-text-muted font-sans leading-relaxed">
                  Expressive typography, generous whitespace, and interactions that feel delightful on every screen.
                </p>
              </div>

              <div>
                <span className="font-handwritten text-accent-coral text-xl font-medium block mb-1">
                  03. Applied AI
                </span>
                <p className="text-xs text-text-muted font-sans leading-relaxed">
                  Embedding real LLM and NLP pipelines into usable web applications that solve real tasks.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

