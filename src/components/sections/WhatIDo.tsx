'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Globe, LayoutDashboard, Cpu, Sparkles } from 'lucide-react';
import { HandDrawnCircle, SketchStar, CurvedArrowRight } from '@/components/HandDrawnAnnotations';

interface Capability {
  number: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  description: string;
  deliverables: string[];
  handwrittenNote: string;
}

const capabilities: Capability[] = [
  {
    number: '01',
    title: 'Web Development',
    subtitle: 'Fast, responsive websites & modern web platforms',
    icon: Globe,
    description:
      'Designing and developing performant, clean websites and web applications tailored for businesses, exporters, and founders. From initial concept to production deployment with TypeScript and Next.js.',
    deliverables: [
      'Custom responsive websites & commercial digital flagships',
      'Next.js, React, and TypeScript architecture with SSR & SSG',
      'Technical SEO, accessible semantic markup, and metadata optimization',
      'Clean CMS and database integrations',
    ],
    handwrittenNote: 'clean code & fast page loads',
  },
  {
    number: '02',
    title: 'Application Development',
    subtitle: 'Dashboards, internal tools & mobile PWAs',
    icon: LayoutDashboard,
    description:
      'Engineering intuitive business tools, customer booking systems, client portals, and mobile-first Progressive Web Apps (PWAs) that run reliably without app-store barriers.',
    deliverables: [
      'Mobile-first PWAs installable on iOS and Android',
      'Custom management dashboards & operational portals',
      'Secure authentication, role-based access, and API integrations',
      'Offline caching and resilient state management',
    ],
    handwrittenNote: '★ zero app-store commissions',
  },
  {
    number: '03',
    title: 'AI & Machine Learning',
    subtitle: 'LLM integrations, NLP pipelines & smart automation',
    icon: Cpu,
    description:
      'Integrating practical machine learning, retrieval-augmented generation (RAG), claim-verification logic, and modern language model APIs into web interfaces to automate manual workflows.',
    deliverables: [
      'Semantic search and vector retrieval pipelines (FAISS, Embeddings)',
      'Custom LLM integrations with OpenAI, Anthropic, or Gemini APIs',
      'Automated claim verification, factual scoring, and text extraction',
      'Streamlit prototypes & production FastAPI / Python backends',
    ],
    handwrittenNote: 'applied AI that actually works',
  },
  {
    number: '04',
    title: 'UI Implementation',
    subtitle: 'Modern interfaces, fluid animation & accessible UX',
    icon: Sparkles,
    description:
      'Translating creative vision into pixel-precise code. Crafting smooth micro-interactions, responsive typography, and tactile UI components that delight users on every device.',
    deliverables: [
      'Fluid responsive typography using CSS clamp() scales',
      'Subtle, purposeful motion with Framer Motion and GSAP',
      'Keyboard accessibility and strict prefers-reduced-motion respect',
      'Design systems and modular component libraries (shadcn/Tailwind)',
    ],
    handwrittenNote: 'details make the difference',
  },
];

export default function WhatIDo() {
  return (
    <section id="services" className="py-24 sm:py-36 bg-bg-secondary text-text-primary border-y border-line">
      <div className="max-w-editorial mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 mb-16 sm:mb-20 border-b border-line">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="font-serif text-lg font-normal text-accent">03</span>
              <span className="w-8 h-[1px] bg-line" />
              <span className="text-xs uppercase tracking-[0.2em] font-sans font-medium text-text-muted">
                What I Do
              </span>
            </div>

            <h2 className="font-serif marginalia-section-title font-normal text-text-primary tracking-tight">
              Capabilities &amp; engineering practice.
            </h2>
          </div>

          <div className="max-w-sm">
            <span className="font-handwritten text-accent text-2xl font-medium block mb-1">
              (crafting across the stack)
            </span>
            <p className="text-sm font-sans text-text-muted leading-relaxed">
              Every service is driven by user experience, clean architecture, and direct founder collaboration.
            </p>
          </div>
        </div>

        {/* 4 Editorial Service Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 lg:gap-y-20">
          {capabilities.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white border border-line p-8 sm:p-10 rounded-sm relative flex flex-col justify-between hover:border-accent transition-colors duration-300 shadow-[0_2px_12px_rgba(0,0,0,0.02)]"
              >
                <div>
                  {/* Top Bar: Number + Icon + Handwritten Tag */}
                  <div className="flex items-center justify-between pb-6 mb-6 border-b border-line">
                    <span className="font-serif text-3xl font-light text-accent">
                      {item.number}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-bg-secondary border border-line flex items-center justify-center text-text-primary">
                      <Icon size={18} />
                    </div>
                  </div>

                  {/* Handwritten Marginalia Sticky Note */}
                  <div className="mb-2">
                    <span className="font-handwritten text-accent text-xl font-medium">
                      ~ {item.handwrittenNote}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-text-primary tracking-tight mb-2">
                    {item.title}
                  </h3>

                  {/* Subtitle */}
                  <span className="text-xs uppercase tracking-wider font-sans font-medium text-text-muted block mb-4">
                    {item.subtitle}
                  </span>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-text-muted font-sans font-light leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {/* Deliverables List */}
                  <div className="space-y-2 pt-4 border-t border-line/60">
                    <span className="text-xs uppercase tracking-wider font-sans font-semibold text-text-primary block mb-2">
                      Key Deliverables:
                    </span>
                    {item.deliverables.map((del, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-text-muted font-sans">
                        <span className="w-1 h-1 rounded-full bg-accent mt-2 shrink-0" />
                        <span>{del}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-line flex items-center justify-between text-xs font-sans text-text-muted">
                  <span>Available for freelance scope</span>
                  <a href="#contact" className="text-accent hover:text-accent-hover font-medium underline">
                    Inquire →
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

