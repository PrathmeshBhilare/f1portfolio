'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Layers, Code2, CheckCircle2 } from 'lucide-react';
import { CurvedArrowRight, SketchStar } from '@/components/HandDrawnAnnotations';

const steps = [
  {
    number: '01',
    name: 'Discover',
    icon: Compass,
    handwritten: 'listening first',
    summary: 'Understand the business, problem, and core requirements.',
    detail:
      'We align on your primary conversion goals, target audience, technical scope, and timelines up front so every step has clarity.',
  },
  {
    number: '02',
    name: 'Plan',
    icon: Layers,
    handwritten: 'architecture & wireframes',
    summary: 'Define the structure, functionality, and user experience.',
    detail:
      'Mapping database schemas, component hierarchies, user flows, and milestone schedules before diving into development.',
  },
  {
    number: '03',
    name: 'Build',
    icon: Code2,
    handwritten: 'crafting & code',
    summary: 'Develop the website or application with high rigor.',
    detail:
      'Writing clean, typed Next.js and TypeScript components with fluid motion and regular staging previews for prompt feedback.',
  },
  {
    number: '04',
    name: 'Refine',
    icon: CheckCircle2,
    handwritten: 'launch & handoff',
    summary: 'Test, improve, and deliver the final product.',
    detail:
      'Cross-device testing, accessibility audits, performance checks, production deployment, and full documentation handoff.',
  },
];

export default function WorkingProcess() {
  return (
    <section id="process" className="py-24 sm:py-36 bg-bg-secondary text-text-primary border-t border-line">
      <div className="max-w-editorial mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 mb-16 sm:mb-20 border-b border-line">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="font-serif text-lg font-normal text-accent">05</span>
              <span className="w-8 h-[1px] bg-line" />
              <span className="text-xs uppercase tracking-[0.2em] font-sans font-medium text-text-muted">
                Working Process
              </span>
            </div>

            <h2 className="font-serif marginalia-section-title font-normal text-text-primary tracking-tight">
              A structured approach from idea to production.
            </h2>
          </div>

          <div className="max-w-sm">
            <span className="font-handwritten text-accent text-2xl font-medium block mb-1">
              simple, transparent, reliable ✦
            </span>
            <p className="text-sm font-sans text-text-muted leading-relaxed">
              No guesswork or bloated bureaucracy. Every project moves through four intentional phases.
            </p>
          </div>
        </div>

        {/* 4 Process Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white border border-line p-7 sm:p-8 rounded-sm relative flex flex-col justify-between hover:border-accent transition-colors duration-300 shadow-[0_2px_8px_rgba(0,0,0,0.02)]"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-line">
                    <span className="font-serif text-2xl font-light text-accent">
                      {step.number}
                    </span>
                    <Icon size={18} className="text-text-muted" />
                  </div>

                  <span className="font-handwritten text-accent text-lg font-medium block mb-2">
                    ~ {step.handwritten}
                  </span>

                  <h3 className="font-serif text-2xl font-normal text-text-primary tracking-tight mb-2">
                    {step.name}
                  </h3>

                  <p className="text-xs sm:text-sm font-sans font-medium text-text-primary/90 mb-3 leading-snug">
                    {step.summary}
                  </p>

                  <p className="text-xs text-text-muted font-sans leading-relaxed font-light">
                    {step.detail}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-line/60 flex items-center justify-between text-[11px] font-mono text-text-muted">
                  <span>PHASE {step.number}</span>
                  {idx < steps.length - 1 && (
                    <span className="text-accent hidden lg:inline">next →</span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

