'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, MapPin, Sparkles } from 'lucide-react';
import { HandDrawnCircle, CurvedArrowRight, SketchStar } from '@/components/HandDrawnAnnotations';

const skillCategories = [
  {
    category: 'Languages & Core',
    skills: ['Python', 'TypeScript', 'JavaScript', 'HTML5 & CSS3', 'Node.js'],
  },
  {
    category: 'Frontend & Frameworks',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'PWA / Mobile Web'],
  },
  {
    category: 'Databases & Backend',
    skills: ['PostgreSQL', 'Supabase', 'Firebase', 'FastAPI', 'REST APIs'],
  },
  {
    category: 'AI / Machine Learning',
    skills: ['Machine Learning', 'AI Integrations', 'Streamlit', 'PyTorch / Transformers', 'FAISS Vector Search'],
  },
];

export default function AboutMe() {
  return (
    <section id="about" className="py-24 sm:py-36 bg-bg-primary text-text-primary">
      <div className="max-w-editorial mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="font-serif text-lg font-normal text-accent">04</span>
          <span className="w-8 h-[1px] bg-line" />
          <span className="text-xs uppercase tracking-[0.2em] font-sans font-medium text-text-muted">
            About Me
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Editorial Bio Narrative */}
          <div className="lg:col-span-6">
            <h2 className="font-serif marginalia-section-title font-normal text-text-primary tracking-tight mb-8">
              Curiosity, craft &amp; <br />
              <span className="italic font-normal text-accent">clean execution.</span>
            </h2>

            <div className="space-y-6 text-base sm:text-lg text-text-muted font-sans font-light leading-relaxed">
              <p>
                I&apos;m <strong className="font-medium text-text-primary">Prathmesh Bhilare</strong>, a Full-stack Developer
                and AI/ML Engineer based in Maharashtra, India. I focus on building digital experiences that marry
                sharp editorial design with reliable, performant engineering.
              </p>
              <p>
                Over the past three years, I have worked across the entire development stack—building Progressive Web Apps
                for premium service businesses, international export portals for commodity trade, financial learning systems,
                and research-backed NLP hallucination detection engines.
              </p>
              <p>
                Instead of working like an agency with layers of account managers, I partner directly with founders and teams.
                Every line of code, design choice, and architectural decision is transparent, intentional, and documented.
              </p>
            </div>

            {/* Core Values with Handwritten Touches */}
            <div className="mt-10 pt-8 border-t border-line space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-accent/10 text-accent flex items-center justify-center shrink-0 mt-0.5">
                  <Check size={13} />
                </div>
                <div>
                  <span className="text-sm font-medium text-text-primary font-sans block">
                    100% Codebase Ownership
                  </span>
                  <span className="text-xs text-text-muted font-sans">
                    Clean Git repositories with thorough documentation and zero vendor lock-in.
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-accent/10 text-accent flex items-center justify-center shrink-0 mt-0.5">
                  <Check size={13} />
                </div>
                <div>
                  <span className="text-sm font-medium text-text-primary font-sans block">
                    Direct Founder Collaboration
                  </span>
                  <span className="text-xs text-text-muted font-sans">
                    Fast feedback loops, regular staging previews, and clear communication.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Technical Toolkit & Marginalia Skills Layout */}
          <div className="lg:col-span-6 bg-bg-secondary p-8 sm:p-12 border border-line rounded-sm relative">
            
            {/* Top Marginalia Label */}
            <div className="flex items-center justify-between pb-6 mb-8 border-b border-line">
              <span className="font-serif text-2xl font-normal text-text-primary">
                Technical Toolkit
              </span>
              <span className="font-handwritten text-accent text-xl font-medium">
                tools of the trade ✦
              </span>
            </div>

            <div className="space-y-8">
              {skillCategories.map((group, gIdx) => (
                <div key={group.category}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs uppercase tracking-widest font-sans font-semibold text-text-muted">
                      {group.category}
                    </span>
                    {gIdx === 0 && (
                      <span className="font-handwritten text-accent text-lg">
                        core foundation →
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3.5 py-1.5 bg-white border border-line text-xs font-sans text-text-primary rounded-sm shadow-[0_1px_2px_rgba(0,0,0,0.02)] hover:border-accent hover:text-accent transition-colors duration-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Status Card */}
            <div className="mt-10 pt-6 border-t border-line flex items-center justify-between text-xs font-sans text-text-muted">
              <div className="flex items-center gap-2">
                <MapPin size={13} className="text-accent" />
                <span>Maharashtra, India</span>
              </div>
              <div className="flex items-center gap-1.5 font-handwritten text-accent text-lg">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>open to new projects</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

