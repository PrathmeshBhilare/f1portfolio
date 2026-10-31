'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ProjectItem {
  id: number;
  title: string;
  tagline: string;
  annotation: string;
  numberedLabel: string;
  buttonText: string;
  buttonBg: string;
  buttonTextColor?: string;
  link?: string;
  image?: string;
  isAiSystem?: boolean;
}

const projectsData: ProjectItem[] = [
  {
    id: 1,
    title: 'Salon PWA',
    tagline: 'High-conversion booking & specialist management PWA.',
    annotation: 'self built',
    numberedLabel: '1. Salon PWA',
    buttonText: 'Get started',
    buttonBg: '#E2455F', // Coral pink like Pirouette in reference
    buttonTextColor: '#FFFFFF',
    link: 'https://salon-app-orpin-eight.vercel.app/',
    image: '/Glow&Glamour.png',
  },
  {
    id: 2,
    title: 'Jagdamb Logistics',
    tagline: 'International agro-export trade & certification portal.',
    annotation: 'client project',
    numberedLabel: '2. Jagdamb Logistics',
    buttonText: 'Get started',
    buttonBg: '#2E8555', // Forest green like Verde in reference
    buttonTextColor: '#FFFFFF',
    link: 'https://jagdambgloballogistics.vercel.app/',
    image: '/projects/Jagdamb Global Logistics.png',
  },
  {
    id: 3,
    title: 'FX Legacy',
    tagline: 'Institutional currency curriculum & session visualizers.',
    annotation: 'full-stack',
    numberedLabel: '3. FX Legacy',
    buttonText: 'Get started',
    buttonBg: '#C06C2E', // Warm ochre brown like Bookworm in reference
    buttonTextColor: '#FFFFFF',
    link: 'https://fx-legacyy.vercel.app/',
    image: '/projects/FX Legacy Trading Platform.png',
  },
  {
    id: 4,
    title: 'FactVerify AI',
    tagline: 'Automated claim decomposition & NLI verification system.',
    annotation: 'AI powered',
    numberedLabel: '4. FactVerify AI',
    buttonText: 'View source',
    buttonBg: '#6B7F48', // Olive green like Second Hem in reference
    buttonTextColor: '#FFFFFF',
    link: 'https://github.com/PrathmeshBhilare',
    isAiSystem: true,
  },
  {
    id: 5,
    title: "Panu's Momos",
    tagline: 'Interactive culinary catalog & local brand storefront.',
    annotation: 'passion project',
    numberedLabel: "5. Panu's Momos",
    buttonText: 'Get started',
    buttonBg: '#7D84EF', // Periwinkle purple like Muse in reference
    buttonTextColor: '#FFFFFF',
    link: 'https://momo-web.prathmeshbhilare52.workers.dev/',
    image: "/projects/Panu's Momos Prototype.png",
  },
];

export default function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const labelsTopRef = useRef<(HTMLDivElement | null)[]>([]);
  const labelsBottomRef = useRef<(HTMLDivElement | null)[]>([]);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkWidth = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    checkWidth();
    window.addEventListener('resize', checkWidth);
    return () => window.removeEventListener('resize', checkWidth);
  }, []);

  useEffect(() => {
    if (!isDesktop || !sectionRef.current || !containerRef.current) return;

    // Check for prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];
      const topLabels = labelsTopRef.current.filter(Boolean) as HTMLDivElement[];
      const bottomLabels = labelsBottomRef.current.filter(Boolean) as HTMLDivElement[];

      if (cards.length !== 5) return;

      // Dynamic horizontal spread step based on viewport width (ensures perfect spacing on any screen)
      const availWidth = Math.min(window.innerWidth, 1360);
      const step = Math.min(250, Math.max(180, Math.floor((availWidth - 100) / 5)));
      const finalOffsets = [-step * 2, -step, 0, step, step * 2];

      // Initial state: Cards 1, 2, 3, 4 are stacked closely behind Card 5 (the primary card)
      // with subtle initial offsets and rotations matching the reference
      cards.forEach((card, i) => {
        if (i === 4) {
          // Card 5 (Panu's Momos / Muse equivalent) starts front and center
          gsap.set(card, {
            x: 0,
            y: 0,
            scale: 1,
            rotation: 0,
            zIndex: 10,
            opacity: 1,
          });
        } else {
          // Stacked behind Card 5 with subtle layering
          const stackOffset = (4 - i) * -12;
          const stackScale = 1 - (4 - i) * 0.035;
          const stackRot = (4 - i) * -1.8;
          gsap.set(card, {
            x: stackOffset,
            y: (4 - i) * 4,
            scale: stackScale,
            rotation: stackRot,
            zIndex: i + 1,
            opacity: i >= 2 ? 0.95 : 0.6, // Slight peek through
          });
        }
      });

      // Initial state for annotations: hidden
      gsap.set(topLabels, { opacity: 0, y: -8 });
      gsap.set(bottomLabels, { opacity: 0, y: 10 });

      // Create scroll-pinned timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=200%',
          pin: true,
          scrub: 1.2,
          anticipatePin: 1,
        },
      });

      // Stage 2: Card 4 slides out to the left from behind Card 5
      tl.to(
        cards[3],
        {
          x: -step * 0.75,
          y: 0,
          scale: 1,
          rotation: -1,
          opacity: 1,
          duration: 1,
          ease: 'power2.inOut',
        },
        0
      );

      // Stage 3: Card 3 and Card 2 peel out progressively to the left
      tl.to(
        cards[2],
        {
          x: -step * 1.5,
          y: 0,
          scale: 1,
          rotation: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power2.inOut',
        },
        0.3
      );

      tl.to(
        cards[1],
        {
          x: -step * 2.25,
          y: 0,
          scale: 1,
          rotation: 1,
          opacity: 1,
          duration: 1.3,
          ease: 'power2.inOut',
        },
        0.5
      );

      // Stage 4: All cards fan out smoothly to their balanced final horizontal positions
      // Final positions:
      // Index 0: -500px, Index 1: -250px, Index 2: 0px, Index 3: 250px, Index 4: 500px
      tl.to(
        cards[0],
        {
          x: finalOffsets[0],
          y: 0,
          scale: 1,
          rotation: 0,
          opacity: 1,
          duration: 1.5,
          ease: 'power2.out',
        },
        1.0
      );

      tl.to(
        cards[1],
        {
          x: finalOffsets[1],
          y: 0,
          scale: 1,
          rotation: 0,
          opacity: 1,
          duration: 1.5,
          ease: 'power2.out',
        },
        1.0
      );

      tl.to(
        cards[2],
        {
          x: finalOffsets[2],
          y: 0,
          scale: 1,
          rotation: 0,
          opacity: 1,
          duration: 1.5,
          ease: 'power2.out',
        },
        1.0
      );

      tl.to(
        cards[3],
        {
          x: finalOffsets[3],
          y: 0,
          scale: 1,
          rotation: 0,
          opacity: 1,
          duration: 1.5,
          ease: 'power2.out',
        },
        1.0
      );

      tl.to(
        cards[4],
        {
          x: finalOffsets[4],
          y: 0,
          scale: 1,
          rotation: 0,
          opacity: 1,
          duration: 1.5,
          ease: 'power2.out',
        },
        1.0
      );

      // Reveal top annotations and bottom labels as cards reach their positions
      tl.to(
        topLabels,
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power2.out',
        },
        1.6
      );

      tl.to(
        bottomLabels,
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power2.out',
        },
        1.6
      );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [isDesktop]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#252527] text-[#F3F1ED] overflow-hidden select-none"
    >
      {/* Subtle Graph-Paper Grid Background Texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
        aria-hidden="true"
      />

      {/* Top Editorial Status Bar (Matches Reference Screenshots) */}
      <div className="relative z-10 w-full pt-8 sm:pt-10 px-6 sm:px-12 lg:px-16 flex items-center justify-between text-xs font-mono text-white/50 border-b border-white/10 pb-4">
        <div className="flex items-center gap-4">
          <span className="text-white/70">2026</span>
          <span className="hidden sm:inline-block w-24 md:w-48 h-[1px] bg-white/20" />
        </div>

        <div className="text-[11px] uppercase tracking-[0.25em] text-white/60 font-sans hidden md:block">
          Curated Works
        </div>

        <div className="flex items-center gap-2 text-white/70">
          <span className="font-sans text-xs">Prathmesh Bhilare</span>
          <span className="font-handwritten text-[#858BFF] text-base italic">projects</span>
        </div>
      </div>

      {/* Header Row: Huge "Projects." Heading + Handwritten Upper-Right Annotation */}
      <div className="relative z-10 w-full pt-10 sm:pt-14 px-6 sm:px-12 lg:px-16 flex flex-col md:flex-row md:items-start justify-between gap-6">
        
        {/* Left: Huge "Projects." Heading */}
        <div className="relative inline-block">
          <h2
            className="font-serif font-normal text-[#F3F1ED] tracking-tight"
            style={{ fontSize: 'clamp(4rem, 10vw, 9.5rem)', lineHeight: 0.95 }}
          >
            Projects.
          </h2>

          {/* Thin, Hand-Drawn Periwinkle Underline */}
          <div className="w-full max-w-[420px] -mt-1 sm:-mt-2">
            <svg
              viewBox="0 0 380 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto"
              aria-hidden="true"
            >
              <path
                d="M4 12C70 6 180 15 376 9"
                stroke="#858BFF"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Right: Handwritten Annotation ("Hard skills? You'll find them all in here") */}
        <div className="md:pt-4 md:text-right max-w-xs md:max-w-sm flex flex-col items-start md:items-end">
          <p className="font-handwritten text-[#858BFF] text-2xl sm:text-3xl lg:text-[28px] font-normal leading-snug">
            Hard skills? You&apos;ll find them all in here
          </p>
          
          {/* Hand-Drawn Curved Arrow pointing down/inward */}
          <div className="w-12 h-14 mt-1 mr-6 md:mr-10">
            <svg
              viewBox="0 0 50 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
              aria-hidden="true"
            >
              <path
                d="M38 4C36 22 28 38 12 50M12 50L6 38M12 50L24 48"
                stroke="#858BFF"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Central Phone Mockups Showcase Container */}
      <div
        ref={containerRef}
        className="relative z-10 w-full min-h-[580px] lg:min-h-[640px] flex items-center justify-center py-8 lg:py-12 px-4 overflow-visible"
      >
        {/* DESKTOP VIEW: GSAP Animated Spread of 5 Phones */}
        {isDesktop ? (
          <div className="relative w-full max-w-[1360px] h-[560px] flex items-center justify-center">
            {projectsData.map((project, idx) => (
              <div
                key={project.id}
                ref={(el) => {
                  cardsRef.current[idx] = el;
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[234px] h-[500px] flex flex-col items-center cursor-pointer group"
                onClick={() => {
                  if (project.link) window.open(project.link, '_blank');
                }}
              >
                {/* Top Handwritten Annotation (e.g. "self built", "client project") */}
                <div
                  ref={(el) => {
                    labelsTopRef.current[idx] = el;
                  }}
                  className="mb-2 text-center pointer-events-none flex flex-col items-center"
                >
                  <span className="font-handwritten text-[#858BFF] text-xl font-medium tracking-wide">
                    {project.annotation}
                  </span>
                  {/* Subtle curved arrow pointing down into phone */}
                  <svg
                    viewBox="0 0 20 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-3.5 -mt-0.5 text-[#858BFF]"
                    aria-hidden="true"
                  >
                    <path
                      d="M10 2V14M10 14L6 10M10 14L14 10"
                      stroke="#858BFF"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Smartphone Device Frame */}
                <div className="relative w-full h-[450px] bg-[#1C1C1E] border-[3px] border-[#38383C] rounded-[42px] p-2 shadow-[0_25px_60px_-10px_rgba(0,0,0,0.85)] ring-1 ring-white/10 group-hover:scale-[1.03] group-hover:border-[#858BFF]/60 transition-all duration-300">
                  
                  {/* Screen Glass Wrapper */}
                  <div className="relative w-full h-full bg-[#121214] rounded-[34px] overflow-hidden flex flex-col justify-between">
                    
                    {/* Top Status Bar & Dynamic Island */}
                    <div className="relative z-30 w-full pt-2.5 px-5 flex items-center justify-between text-[10px] text-white/80 font-sans pointer-events-none">
                      <span className="font-semibold">9:41</span>
                      {/* Dynamic Island Pill */}
                      <div className="w-18 h-4 bg-black rounded-full" />
                      <div className="flex items-center gap-1.5 opacity-80">
                        <span className="text-[9px]">5G</span>
                        <div className="w-3.5 h-2 border border-white/80 rounded-[2px] p-0.5 flex items-center">
                          <div className="w-full h-full bg-white/80 rounded-[1px]" />
                        </div>
                      </div>
                    </div>

                    {/* Screenshot / Screen Artwork */}
                    <div className="absolute inset-0 w-full h-full z-10">
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt={`${project.title} screenshot`}
                          fill
                          sizes="240px"
                          className="object-cover object-top opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                        />
                      ) : (
                        /* AI Fact Verification System UI */
                        <div className="w-full h-full bg-[#18181B] p-4 pt-12 flex flex-col justify-between font-mono text-[10px] text-white/90">
                          <div className="space-y-2 pt-2">
                            <div className="flex items-center justify-between text-[9px] text-[#858BFF] pb-1 border-b border-white/10">
                              <span>CLAIM ENGINE</span>
                              <span>94.8% ACC</span>
                            </div>
                            <div className="p-2.5 bg-white/5 border border-white/10 rounded-lg">
                              <span className="text-[9px] text-white/50 block mb-0.5">ATOMIC PROPOSITION</span>
                              <p className="text-[10px] font-sans text-white/90 leading-tight">
                                LLM output claim cross-verified with authoritative vector corpus.
                              </p>
                            </div>
                            <div className="p-2 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-emerald-400 text-[9px] flex items-center justify-between">
                              <span>VERIFICATION STATUS</span>
                              <span className="font-bold">VERIFIED ✓</span>
                            </div>
                          </div>
                          <div className="text-[8px] text-white/40 pb-20">
                            Dense FAISS vector retrieval + NLI entailment
                          </div>
                        </div>
                      )}

                      {/* Editorial Gradient Overlay for Text Readability */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-15" />
                    </div>

                    {/* Bottom Project Details (Title, Description, CTA, Dots) */}
                    <div className="relative z-30 p-5 mt-auto flex flex-col items-center text-center">
                      <h3 className="font-serif text-2xl text-white font-normal tracking-tight mb-1">
                        {project.title}
                      </h3>
                      <p className="font-sans text-[11px] text-white/80 line-clamp-2 leading-relaxed mb-3">
                        {project.tagline}
                      </p>

                      {/* Pill CTA Button (Matches Reference Style e.g. "Get started") */}
                      <div
                        className="w-full py-2 px-3 rounded-full text-xs font-sans font-medium shadow-md flex items-center justify-center gap-1.5 transition-transform duration-200 group-hover:scale-[1.02]"
                        style={{
                          backgroundColor: project.buttonBg,
                          color: project.buttonTextColor || '#FFFFFF',
                        }}
                      >
                        <span>{project.buttonText}</span>
                        <ArrowUpRight size={12} />
                      </div>

                      {/* Pagination Indicator Dots */}
                      <div className="flex items-center justify-center gap-1 mt-2.5 opacity-60">
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                        <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                        <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                      </div>
                    </div>

                  </div>
                </div>

                {/* Bottom Numbered Handwritten Label (e.g. "1. Salon PWA") */}
                <div
                  ref={(el) => {
                    labelsBottomRef.current[idx] = el;
                  }}
                  className="mt-3 text-center pointer-events-none"
                >
                  <span className="font-handwritten text-[#858BFF] text-xl font-medium tracking-wide">
                    {project.numberedLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* MOBILE / TABLET VIEW: Touch-Friendly Responsive Card Deck */
          <div className="w-full max-w-md mx-auto flex flex-col gap-12 py-4">
            {projectsData.map((project) => (
              <div
                key={project.id}
                className="flex flex-col items-center cursor-pointer"
                onClick={() => {
                  if (project.link) window.open(project.link, '_blank');
                }}
              >
                {/* Top Annotation */}
                <div className="mb-2 text-center flex flex-col items-center">
                  <span className="font-handwritten text-[#858BFF] text-2xl font-medium">
                    {project.annotation}
                  </span>
                  <svg
                    viewBox="0 0 20 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-3.5 text-[#858BFF]"
                    aria-hidden="true"
                  >
                    <path
                      d="M10 2V14M10 14L6 10M10 14L14 10"
                      stroke="#858BFF"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Phone Frame */}
                <div className="relative w-[260px] sm:w-[280px] h-[520px] bg-[#1C1C1E] border-[3px] border-[#38383C] rounded-[44px] p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.8)] ring-1 ring-white/10">
                  <div className="relative w-full h-full bg-[#121214] rounded-[36px] overflow-hidden flex flex-col justify-between">
                    
                    {/* Status Bar */}
                    <div className="relative z-30 w-full pt-2.5 px-5 flex items-center justify-between text-[10px] text-white/80 font-sans pointer-events-none">
                      <span className="font-semibold">9:41</span>
                      <div className="w-20 h-4 bg-black rounded-full" />
                      <div className="flex items-center gap-1.5 opacity-80">
                        <span className="text-[9px]">5G</span>
                      </div>
                    </div>

                    {/* Screenshot */}
                    <div className="absolute inset-0 w-full h-full z-10">
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt={`${project.title} screenshot`}
                          fill
                          sizes="280px"
                          className="object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#18181B] p-4 pt-14 flex flex-col justify-between font-mono text-xs text-white/90">
                          <div className="space-y-3">
                            <div className="flex items-center justify-between text-[10px] text-[#858BFF] pb-1 border-b border-white/10">
                              <span>CLAIM ENGINE</span>
                              <span>VERIFIED ✓</span>
                            </div>
                            <div className="p-3 bg-white/5 border border-white/10 rounded-lg">
                              <span className="text-[9px] text-white/50 block mb-1">FACTUAL PROPOSITION</span>
                              <p className="text-xs font-sans text-white/90 leading-tight">
                                LLM output claim cross-verified with authoritative vector corpus.
                              </p>
                            </div>
                          </div>
                          <div className="text-[10px] text-white/40 pb-20">
                            Dense FAISS vector retrieval + NLI entailment
                          </div>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-15" />
                    </div>

                    {/* Content */}
                    <div className="relative z-30 p-5 mt-auto flex flex-col items-center text-center">
                      <h3 className="font-serif text-2xl text-white font-normal tracking-tight mb-1">
                        {project.title}
                      </h3>
                      <p className="font-sans text-xs text-white/80 line-clamp-2 leading-relaxed mb-3">
                        {project.tagline}
                      </p>

                      <div
                        className="w-full py-2.5 px-4 rounded-full text-xs font-sans font-medium shadow-md flex items-center justify-center gap-1.5"
                        style={{
                          backgroundColor: project.buttonBg,
                          color: project.buttonTextColor || '#FFFFFF',
                        }}
                      >
                        <span>{project.buttonText}</span>
                        <ArrowUpRight size={13} />
                      </div>

                      <div className="flex items-center justify-center gap-1 mt-3 opacity-60">
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                        <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                        <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                      </div>
                    </div>

                  </div>
                </div>

                {/* Bottom Numbered Label */}
                <div className="mt-3 text-center">
                  <span className="font-handwritten text-[#858BFF] text-2xl font-medium">
                    {project.numberedLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Editorial Accent Strip */}
      <div className="relative z-10 w-full pb-8 sm:pb-12 px-6 sm:px-12 lg:px-16 flex items-center justify-between text-xs font-sans text-white/40 border-t border-white/10 pt-4">
        <span>Prathmesh Bhilare · Selected Works</span>
        <span className="font-handwritten text-[#858BFF] text-lg">click any device to open project ↗</span>
      </div>
    </section>
  );
}
