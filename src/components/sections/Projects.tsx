'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';
import { GithubIcon } from '@/components/Icons';
import { SketchStar, CurvedArrowRight } from '@/components/HandDrawnAnnotations';

interface Project {
  id: number;
  name: string;
  status: 'LIVE' | 'PROTOTYPE';
  category: string;
  summary: string;
  role: string;
  techStack: string[];
  links: {
    demo?: string;
    github?: string;
  };
  image?: string;
}

const allProjects: Project[] = [
  {
    id: 1,
    name: 'Salon Management & Booking PWA',
    status: 'LIVE',
    category: 'Progressive Web Application (PWA)',
    summary:
      'High-conversion, mobile-first Progressive Web App designed for premium salons, offering appointment scheduling, stylist allocation, and offline caching.',
    role: 'Lead Full-Stack Developer',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PWA', 'Framer Motion'],
    links: { demo: 'https://salon-app-orpin-eight.vercel.app/' },
    image: '/projects/Premium Hair Salon PWA.png',
  },
  {
    id: 2,
    name: 'Jagdamb Global Logistics',
    status: 'LIVE',
    category: 'Commercial Agro-Export Website',
    summary:
      'International export business digital presence showcasing agricultural commodities, global delivery reach, APEDA certifications, and client trade inquiry channels.',
    role: 'Full Stack Developer',
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    links: { demo: 'https://jagdambgloballogistics.vercel.app/' },
    image: '/projects/Jagdamb Global Logistics.png',
  },
  {
    id: 3,
    name: 'FX Legacy Trading Platform',
    status: 'LIVE',
    category: 'Financial Education Platform',
    summary:
      'Modern currency trading education hub featuring curriculum modules, market session breakdown charts, and secure student accounts.',
    role: 'Full Stack Developer',
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    links: { demo: 'https://fx-legacyy.vercel.app/' },
    image: '/projects/FX Legacy Trading Platform.png',
  },
  {
    id: 4,
    name: 'AI Hallucination & Fact Verification Engine',
    status: 'PROTOTYPE',
    category: 'AI / Machine Learning System',
    summary:
      'Claim extraction and semantic cross-referencing pipeline designed to detect and score factual inaccuracies in LLM-generated text against verified reference documents.',
    role: 'AI/ML Developer & Researcher',
    techStack: ['Python', 'Streamlit', 'FAISS', 'PyTorch', 'FastAPI'],
    links: { github: 'https://github.com/PrathmeshBhilare' },
  },
  {
    id: 5,
    name: "Panu's Momos Digital Storefront",
    status: 'PROTOTYPE',
    category: 'Food Store Digital Experience',
    summary:
      'Vibrant, custom digital storefront and interactive food catalog tailored for a popular local momo establishment in Pune.',
    role: 'Web Designer & Developer',
    techStack: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
    links: { demo: 'https://momo-web.prathmeshbhilare52.workers.dev/' },
    image: "/projects/Panu's Momos Prototype.png",
  },
];

type FilterType = 'ALL' | 'LIVE' | 'PROTOTYPE';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('ALL');

  const filteredProjects = allProjects.filter((p) => {
    if (activeFilter === 'ALL') return true;
    return p.status === activeFilter;
  });

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary pt-32 sm:pt-40 pb-24 border-b border-line">
      <div className="max-w-editorial mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Back Link */}
        <div className="mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-text-muted hover:text-text-primary font-sans transition-colors group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Page Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-serif text-lg font-normal text-accent">Archive</span>
            <span className="w-8 h-[1px] bg-line" />
            <span className="font-handwritten text-accent text-2xl font-medium">
              (complete collection ✦)
            </span>
          </div>

          <h1 className="font-serif marginalia-section-title font-normal text-text-primary tracking-tight mb-4">
            Projects, prototypes &amp; systems.
          </h1>
          <p className="text-base sm:text-lg text-text-muted font-sans font-light leading-relaxed">
            A comprehensive catalog of production client websites, interactive web applications,
            mobile prototypes, and AI experiments.
          </p>
        </div>

        {/* Filter Tabs with Marginalia aesthetic */}
        <div className="flex flex-wrap items-center gap-3 mb-14 pb-6 border-b border-line">
          <button
            type="button"
            onClick={() => setActiveFilter('ALL')}
            className={`px-4 py-2 text-xs uppercase tracking-wider font-sans rounded-full transition-all ${
              activeFilter === 'ALL'
                ? 'bg-text-primary text-white font-medium shadow-sm'
                : 'bg-bg-secondary text-text-muted hover:text-text-primary border border-line'
            }`}
          >
            All Work ({allProjects.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveFilter('LIVE')}
            className={`px-4 py-2 text-xs uppercase tracking-wider font-sans rounded-full transition-all ${
              activeFilter === 'LIVE'
                ? 'bg-text-primary text-white font-medium shadow-sm'
                : 'bg-bg-secondary text-text-muted hover:text-text-primary border border-line'
            }`}
          >
            Live Projects ({allProjects.filter((p) => p.status === 'LIVE').length})
          </button>

          <button
            type="button"
            onClick={() => setActiveFilter('PROTOTYPE')}
            className={`px-4 py-2 text-xs uppercase tracking-wider font-sans rounded-full transition-all ${
              activeFilter === 'PROTOTYPE'
                ? 'bg-text-primary text-white font-medium shadow-sm'
                : 'bg-bg-secondary text-text-muted hover:text-text-primary border border-line'
            }`}
          >
            Prototypes ({allProjects.filter((p) => p.status === 'PROTOTYPE').length})
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-line rounded-sm overflow-hidden flex flex-col justify-between hover:border-accent transition-colors duration-200 shadow-[0_2px_12px_rgba(0,0,0,0.02)] group"
              >
                <div>
                  {/* Thumbnail */}
                  {project.image ? (
                    <div className="relative aspect-[16/10] bg-bg-secondary border-b border-line overflow-hidden p-2">
                      <div className="relative w-full h-full overflow-hidden rounded-xs bg-white">
                        <Image
                          src={project.image}
                          alt={`${project.name} preview`}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="aspect-[16/10] bg-bg-secondary border-b border-line p-6 flex flex-col justify-between">
                      <span className="text-[10px] uppercase tracking-widest text-text-muted font-mono">
                        System Architecture Case Study
                      </span>
                      <span className="font-serif text-2xl font-normal text-text-primary">
                        {project.name}
                      </span>
                      <span className="font-handwritten text-accent text-xl font-medium">
                        (NLP &amp; vector search prototype)
                      </span>
                    </div>
                  )}

                  <div className="p-6 sm:p-8">
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full border ${
                          project.status === 'LIVE'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-600/30'
                            : 'bg-bg-secondary text-text-muted border-line'
                        }`}
                      >
                        {project.status === 'LIVE' ? 'Live Production' : 'Research Prototype'}
                      </span>
                      <span className="text-xs text-text-muted font-sans uppercase tracking-wider">
                        {project.category}
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl font-normal text-text-primary tracking-tight mb-3 group-hover:text-accent transition-colors">
                      {project.name}
                    </h2>

                    <p className="text-sm text-text-muted font-sans font-light leading-relaxed mb-6">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 bg-bg-secondary border border-line text-[11px] font-sans text-text-primary rounded-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:px-8 sm:pb-8 pt-0 flex items-center justify-between border-t border-line/50">
                  <span className="text-xs text-text-muted font-sans">
                    {project.role}
                  </span>

                  <div className="flex items-center gap-3">
                    {project.links.demo && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-accent hover:text-accent-hover transition-colors"
                      >
                        <span>Open live</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-accent hover:text-accent-hover transition-colors"
                      >
                        <GithubIcon size={13} />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 p-8 sm:p-12 bg-bg-secondary border border-line rounded-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal tracking-tight text-text-primary">
              Looking for something tailored to your project?
            </h3>
            <p className="mt-1 text-sm text-text-muted font-sans font-light">
              I can walk you through live workflows and discuss practical execution.
            </p>
          </div>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-text-primary hover:bg-accent text-white text-xs font-sans font-medium uppercase tracking-wider rounded-full transition-all shrink-0 shadow-sm"
          >
            <span>Start a conversation</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

      </div>
    </div>
  );
}
