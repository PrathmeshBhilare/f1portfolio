'use client';

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function PortfolioCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;
    
    gsap.fromTo(contentRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="py-24 md:py-32 bg-bg-primary text-text-primary px-4 border-y border-line">
      <div className="max-w-6xl mx-auto flex flex-col items-center justify-center text-center">
        <div ref={contentRef} className="flex flex-col items-center gap-8">
          <div className="flex flex-col items-center gap-4">
            <h2 className="font-display text-4xl md:text-6xl text-text-primary uppercase tracking-tighter font-bold">
              PORTFOLIO WALL
            </h2>
            <p className="font-sans text-text-muted text-base md:text-lg max-w-xl">
              Explore my complete collection of live projects, prototypes, and engineering case studies in the garage.
            </p>
          </div>
          
          <Link href="/portfolio" className="group relative overflow-hidden px-8 py-4 border border-accent text-accent uppercase font-display font-semibold tracking-widest text-sm transition-transform active:scale-95 flex items-center gap-3" style={{ clipPath: 'polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)' }}>
            <span className="relative z-10 group-hover:text-bg-primary transition-colors duration-200 flex items-center gap-3">
              ENTER THE GARAGE <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-accent transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
          </Link>
        </div>
      </div>
    </section>
  );
}
