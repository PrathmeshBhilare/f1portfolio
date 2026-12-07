'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from '@/components/Icons';

interface Project {
  id: number;
  name: string;
  status: 'LIVE' | 'PROTOTYPE';
  statusLabel: string;
  category: string;
  summary: string;
  features?: string[];
  role: string;
  techStack: string[];
  links: {
    demo?: string;
    github?: string;
  };
  ctaLabel?: string;
  image?: string;
}

const allProjects: Project[] = [
  {
    id: 1,
    name: 'Salon Management & Booking PWA',
    status: 'LIVE',
    statusLabel: 'Live Production',
    category: 'Progressive Web Application (PWA)',
    summary:
      'High-conversion, mobile-first Progressive Web App designed for premium salons, offering appointment scheduling, stylist allocation, and offline caching.',
    features: [
      'Instant home-screen installability',
      'Multi-step stylist booking flow',
      'Offline appointment caching',
    ],
    role: 'Lead Full-Stack Developer',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PWA', 'Framer Motion'],
    links: { demo: 'https://salon-app-orpin-eight.vercel.app/' },
    ctaLabel: 'Open Live Site',
    image: '/projects/Premium Hair Salon PWA.png',
  },
  {
    id: 2,
    name: 'Pooja Furniture',
    status: 'PROTOTYPE',
    statusLabel: 'Website Concept · Live Prototype',
    category: 'Furniture Store Website',
    summary:
      'A modern furniture business website concept designed to showcase furniture collections, products, business information and contact details.',
    features: [
      'Modern furniture showcase',
      'Product and collection sections',
      'Business information',
      'Contact and inquiry options',
      'Responsive design',
    ],
    role: 'Website Concept · Prathmesh Builds',
    techStack: ['React', 'Tailwind CSS', 'Lucide Icons', 'Cloudflare Workers'],
    links: { demo: 'https://pooja-furniture.prathmeshbuids.workers.dev/' },
    ctaLabel: 'View Live Prototype',
    image: '/projects/pooja-furniture-desktop.png',
  },
  {
    id: 3,
    name: 'Alishan Furniture',
    status: 'PROTOTYPE',
    statusLabel: 'Website Concept · Live Prototype',
    category: 'Furniture Store Website',
    summary:
      'A premium website concept for a furniture brand, designed to present its products and collections through an elegant digital storefront.',
    features: [
      'Product showcase',
      'Furniture categories',
      'Premium visual design',
      'Business information',
      'Customer inquiry options',
      'Mobile responsive layout',
    ],
    role: 'Website Concept · Prathmesh Builds',
    techStack: ['React', 'Tailwind CSS', 'Lucide Icons', 'Cloudflare Workers'],
    links: { demo: 'https://alishan-furniture.prathmeshbuids.workers.dev/' },
    ctaLabel: 'View Live Prototype',
    image: '/projects/alishan-furniture-desktop.png',
  },
  {
    id: 4,
    name: 'Club O7 Cafe',
    status: 'PROTOTYPE',
    statusLabel: 'Live Prototype · Website Concept',
    category: 'Cafe & Restaurant Website',
    summary:
      "A modern cafe website concept designed to establish an online presence and showcase the cafe's atmosphere, menu and business details.",
    features: [
      'Cafe introduction',
      'Menu presentation',
      'Ambience and gallery section',
      'Location and contact information',
      'Responsive design',
    ],
    role: 'Live Prototype · Prathmesh Builds',
    techStack: ['React', 'Tailwind CSS', 'Lucide Icons', 'Cloudflare Workers'],
    links: { demo: 'https://club-o7-cafe.prathmeshbuids.workers.dev/' },
    ctaLabel: 'View Live Prototype',
    image: '/projects/club-o7-cafe-desktop.png',
  },
  {
    id: 5,
    name: 'Cafe Brewtopia',
    status: 'PROTOTYPE',
    statusLabel: 'Live Prototype · Website Concept',
    category: 'Cafe Website',
    summary:
      'A stylish cafe website concept focused on presenting the brand identity, menu, atmosphere and customer information.',
    features: [
      'Modern cafe landing page',
      'Menu showcase',
      'Photo gallery',
      'Location and contact section',
      'Mobile-friendly design',
    ],
    role: 'Live Prototype · Prathmesh Builds',
    techStack: ['React', 'Tailwind CSS', 'Lucide Icons', 'Cloudflare Workers'],
    links: { demo: 'https://cafe-brewtopia-sta.prathmeshbuids.workers.dev/' },
    ctaLabel: 'View Live Prototype',
    image: '/projects/cafe-brewtopia-desktop.png',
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
    <div className="min-h-screen bg-[#ecebe7] text-[#242426] pt-16 sm:pt-20 pb-24 border-b border-[#DCDAD4]">
      <div className="max-w-editorial mx-auto px-6 sm:px-10 lg:px-14">
        {/* Back Link */}
        <div className="mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#666666] hover:text-[#242426] font-sans transition-colors group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Page Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-serif text-lg font-normal text-[#7D84EF]">Featured Work</span>
            <span className="w-8 h-[1px] bg-[#DCDAD4]" />
            <span className="font-handwritten text-[#7D84EF] text-2xl font-medium">
              (PWA &amp; live industry prototypes ✦)
            </span>
          </div>

          <h1 className="font-serif marginalia-section-title font-normal text-[#242426] tracking-tight mb-4">
            Projects &amp; live prototypes.
          </h1>
          <p className="text-base sm:text-lg text-[#666666] font-sans font-light leading-relaxed">
            Featuring our mobile-first Salon PWA alongside live website concepts crafted across
            furniture retail and cafe hospitality industries.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-3 mb-14 pb-6 border-b border-[#DCDAD4]">
          <button
            type="button"
            onClick={() => setActiveFilter('ALL')}
            className={`px-4 py-2 text-xs uppercase tracking-wider font-sans rounded-full transition-all ${
              activeFilter === 'ALL'
                ? 'bg-[#242426] text-white font-medium shadow-sm'
                : 'bg-[#FAF8F5] text-[#666666] hover:text-[#242426] border border-[#DCDAD4]'
            }`}
          >
            All Work ({allProjects.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveFilter('LIVE')}
            className={`px-4 py-2 text-xs uppercase tracking-wider font-sans rounded-full transition-all ${
              activeFilter === 'LIVE'
                ? 'bg-[#242426] text-white font-medium shadow-sm'
                : 'bg-[#FAF8F5] text-[#666666] hover:text-[#242426] border border-[#DCDAD4]'
            }`}
          >
            Live Apps ({allProjects.filter((p) => p.status === 'LIVE').length})
          </button>

          <button
            type="button"
            onClick={() => setActiveFilter('PROTOTYPE')}
            className={`px-4 py-2 text-xs uppercase tracking-wider font-sans rounded-full transition-all ${
              activeFilter === 'PROTOTYPE'
                ? 'bg-[#242426] text-white font-medium shadow-sm'
                : 'bg-[#FAF8F5] text-[#666666] hover:text-[#242426] border border-[#DCDAD4]'
            }`}
          >
            Website Concepts &amp; Prototypes ({allProjects.filter((p) => p.status === 'PROTOTYPE').length})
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
                className="bg-white border border-[#DCDAD4] rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#7D84EF] transition-colors duration-200 shadow-[0_2px_12px_rgba(0,0,0,0.03)] group"
              >
                <div>
                  {/* Live Website Preview Thumbnail */}
                  {project.image && (
                    <a
                      href={project.links.demo || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block relative aspect-[16/10] bg-[#FAF8F5] border-b border-[#DCDAD4] overflow-hidden p-2"
                    >
                      <div className="relative w-full h-full overflow-hidden rounded-lg bg-white">
                        <Image
                          src={project.image}
                          alt={`${project.name} live website preview`}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    </a>
                  )}

                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-center gap-2.5 mb-3">
                      <span
                        className={`text-[10px] uppercase tracking-wider font-semibold px-2.5 py-0.5 rounded-full border ${
                          project.status === 'LIVE'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-600/30'
                            : 'bg-[#7D84EF]/10 text-[#545BE8] border-[#7D84EF]/30'
                        }`}
                      >
                        {project.statusLabel}
                      </span>
                      <span className="text-xs text-[#666666] font-sans uppercase tracking-wider">
                        {project.category}
                      </span>
                    </div>

                    <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#242426] tracking-tight mb-3 group-hover:text-[#7D84EF] transition-colors">
                      {project.name}
                    </h2>

                    <p className="text-sm text-[#666666] font-sans font-light leading-relaxed mb-5">
                      {project.summary}
                    </p>

                    {project.features && project.features.length > 0 && (
                      <div className="mb-5 pt-4 border-t border-[#DCDAD4]/60">
                        <span className="text-[11px] uppercase tracking-wider font-sans font-semibold text-[#242426] block mb-2">
                          Key Features:
                        </span>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          {project.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-1.5 text-xs text-[#666666] font-sans"
                            >
                              <CheckCircle2
                                size={13}
                                className="text-[#7D84EF] shrink-0 mt-0.5"
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 bg-[#FAF8F5] border border-[#DCDAD4] text-[11px] font-sans text-[#242426] rounded-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:px-8 sm:py-5 flex items-center justify-between border-t border-[#DCDAD4]/70 bg-[#FAF8F5]/60">
                  <span className="text-xs text-[#666666] font-sans">
                    {project.role}
                  </span>

                  <div className="flex items-center gap-3">
                    {project.links.demo && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#242426] hover:bg-[#7D84EF] text-white text-xs font-sans font-medium transition-colors"
                      >
                        <span>{project.ctaLabel || 'View Live Prototype'}</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#7D84EF] hover:text-[#545BE8] transition-colors"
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
        <div className="mt-20 p-8 sm:p-12 bg-white border border-[#DCDAD4] rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal tracking-tight text-[#242426]">
              Looking for something tailored to your business?
            </h3>
            <p className="mt-1 text-sm text-[#666666] font-sans font-light">
              Let&apos;s discuss a custom website concept or web application built around your brand.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#242426] hover:bg-[#7D84EF] text-white text-xs font-sans font-medium uppercase tracking-wider rounded-full transition-all shrink-0 shadow-sm"
          >
            <span>Start a conversation</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
