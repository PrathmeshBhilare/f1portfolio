'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const allProjects = [
  {
    id: 1,
    name: 'Jagdamb Global Logistics',
    status: 'LIVE',
    mission: 'Premium export business website designed to showcase products, global capabilities, certifications, and international trade services.',
    role: 'Full Stack Developer',
    category: 'EXPORT BUSINESS WEBSITE',
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    links: { demo: 'https://jagdambgloballogistics.vercel.app/', github: '#', caseStudy: '#' },
    image: '/projects/Jagdamb Global Logistics.png'
  },
  {
    id: 2,
    name: 'FX Legacy Trading Platform',
    status: 'LIVE',
    mission: 'Premium trading education platform inspired by institutional finance and modern digital experiences.',
    role: 'Full Stack Developer',
    category: 'TRADING EDUCATION PLATFORM',
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'Lenis', 'Supabase'],
    links: { demo: 'https://fx-legacyy.vercel.app/', github: '#', caseStudy: '#' },
    image: '/projects/FX Legacy Trading Platform.png'
  },
  {
    id: 3,
    name: 'Lumière Hair Studio',
    status: 'PROTOTYPE',
    mission: 'An intuitive, high-conversion booking interface tailored exclusively for premium hair studios.',
    role: 'UI/UX Designer & Developer',
    category: 'SALON BOOKING PWA & WEB APP',
    techStack: ['React', 'Tailwind CSS', 'Framer Motion', 'Next.js'],
    links: { demo: 'https://salon-nexus-prototype.prathmeshbhilare52.workers.dev/', github: '#', caseStudy: '#' },
    image: '/projects/Lumière Hair Studio Prototype.png'
  },
  {
    id: 4,
    name: "Panu's Momos",
    status: 'PROTOTYPE',
    mission: 'A vibrant, custom digital storefront tailored for a beloved local Momo shop in Pune.',
    role: 'Web Designer & Developer',
    category: 'FOOD STORE DIGITAL EXPERIENCE',
    techStack: ['React', 'Tailwind CSS', 'Framer Motion'],
    links: { demo: 'https://momo-web.prathmeshbhilare52.workers.dev/', github: '#', caseStudy: '#' },
    image: "/projects/Panu's Momos Prototype.png"
  },
  {
    id: 5,
    name: 'BeautyBook',
    status: 'PROTOTYPE',
    mission: 'A premium, all-in-one digital booking experience designed specifically for high-end beauty parlours and spas.',
    role: 'Frontend Developer & UI Designer',
    category: 'BEAUTY BOOKING PLATFORM',
    techStack: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
    links: { demo: 'https://beautybook.prathmeshbhilareml.workers.dev/', github: '#', caseStudy: '#' },
    image: '/projects/BeautyBook Prototype.png'
  },
  {
    id: 6,
    name: 'Chaturthi Pure Veg',
    status: 'PROTOTYPE',
    mission: 'A custom-designed digital storefront for an authentic, premium pure veg restaurant in Koregaon.',
    role: 'Frontend Developer & UI Designer',
    category: 'RESTAURANT WEBSITE EXPERIENCE',
    techStack: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
    links: { demo: 'https://chaturthi-web.prathmeshbhilare52.workers.dev/', github: '#', caseStudy: '#' },
    image: '/projects/Chaturthi Pure Veg Prototype.png'
  },
  {
    id: 7,
    name: 'Premium Hair Salon PWA',
    status: 'LIVE',
    mission: 'A visually striking Progressive Web App designed for high-end salons.',
    role: 'Lead Developer',
    category: 'SALON BOOKING PWA & WEB APP',
    techStack: ['Next.js', 'TailwindCSS', 'Framer Motion', 'PWA'],
    links: { demo: 'https://salon-app-nu-six.vercel.app', github: '#', caseStudy: '#' },
    image: '/projects/Premium Hair Salon PWA.png'
  }
];

type FilterType = 'ALL' | 'LIVE' | 'PROTOTYPE';
const filters: FilterType[] = ['ALL', 'LIVE', 'PROTOTYPE'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('ALL');
  const [activeProjectId, setActiveProjectId] = useState<number>(1);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      let currentActiveId = activeProjectId;
      
      allProjects.forEach((project) => {
        const element = document.getElementById(`project-${project.id}`);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Adjust threshold so that when the element is somewhat centered or slightly above center, it becomes active.
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 3) {
            currentActiveId = project.id;
          }
        }
      });
      
      if (currentActiveId !== activeProjectId) {
        setActiveProjectId(currentActiveId);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Trigger once on mount
    handleScroll();
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeProjectId, activeFilter]);
  
  const filteredProjects = allProjects.filter(p => activeFilter === 'ALL' || p.status === activeFilter);
  const featuredProject = filteredProjects.length > 0 ? filteredProjects[0] : null;
  const listProjects = filteredProjects.length > 1 ? filteredProjects.slice(1) : [];

  const liveCount = allProjects.filter(p => p.status === 'LIVE').length;
  const prototypeCount = allProjects.filter(p => p.status === 'PROTOTYPE').length;

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary relative flex flex-col xl:flex-row overflow-hidden">
      {/* Subtle background technical grid/gradients */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden flex items-center justify-center">
        <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-accent/5 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[40%] h-[40%] bg-accent-secondary/5 blur-[100px] rounded-full mix-blend-screen" />
        <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)', backgroundSize: '40px 40px', backgroundPosition: 'center center' }} />
      </div>

      {/* Sidebar (Pit Wall) - Desktop only */}
      <aside className="w-full xl:w-[320px] xl:h-screen xl:sticky xl:top-0 border-b xl:border-b-0 xl:border-r border-line bg-bg-primary/90 backdrop-blur-md z-40 flex flex-col p-6 md:p-10 xl:p-12 shrink-0">
        <div className="flex items-center gap-3 mb-10 xl:mb-20">
          <div className="w-8 h-8 rounded-full border border-line flex items-center justify-center relative">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <span className="absolute -right-2 -top-2 text-[8px] text-text-muted">N</span>
          </div>
          <span className="font-display text-xs tracking-[0.2em] text-text-muted uppercase">Pit Wall</span>
        </div>

        <div className="hidden xl:block flex-1 overflow-y-auto pr-4 custom-scrollbar">
          <h4 className="font-display text-[10px] text-text-muted uppercase tracking-widest mb-8">Projects</h4>
          <ul className="space-y-8">
            {allProjects.map((p, i) => {
              const isActive = activeProjectId === p.id;
              
              return (
                <li 
                  key={p.id} 
                  className="group cursor-pointer relative"
                  onClick={() => handleScrollToSection(`project-${p.id}`)}
                >
                  {isActive && (
                    <motion.div 
                      layoutId="activeSidebarIndicator"
                      className="absolute -left-4 top-1 bottom-1 w-[2px] bg-accent rounded-full"
                    />
                  )}
                  <div className="flex items-start gap-4">
                    <span className={`font-display text-sm font-bold transition-colors duration-300 ${isActive ? 'text-accent' : 'text-text-muted group-hover:text-text-primary'}`}>
                      {String(p.id).padStart(2, '0')}
                    </span>
                    <div className="flex flex-col">
                      <span className={`font-display text-[13px] tracking-wide uppercase leading-snug transition-colors duration-300 ${isActive ? 'text-text-primary' : 'text-text-muted group-hover:text-text-primary'}`}>
                        {p.name.split(' ').map((word, j) => (
                          <React.Fragment key={j}>
                            {word}
                            <br />
                          </React.Fragment>
                        ))}
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mt-auto hidden xl:block pt-10 border-t border-line/50">
          <h4 className="font-display text-[10px] text-text-muted uppercase tracking-widest mb-6">Overview</h4>
          <div className="space-y-3 mb-10">
            <p className="font-sans text-xs text-text-muted flex justify-between"><span className="uppercase tracking-widest">Projects</span> <span className="text-text-primary font-display">{String(allProjects.length).padStart(2, '0')}</span></p>
            <p className="font-sans text-xs text-text-muted flex justify-between"><span className="uppercase tracking-widest">Live</span> <span className="text-text-primary font-display">{String(liveCount).padStart(2, '0')}</span></p>
            <p className="font-sans text-xs text-text-muted flex justify-between"><span className="uppercase tracking-widest">Prototypes</span> <span className="text-text-primary font-display">{String(prototypeCount).padStart(2, '0')}</span></p>
          </div>
          
          <a href="https://wa.me/919022536817" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-4 border border-line hover:border-accent text-text-primary hover:text-accent uppercase font-display font-semibold tracking-widest text-xs transition-colors group w-full justify-between">
            LET'S TALK <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 relative z-10 w-full xl:min-w-0">
        <div className="max-w-[1100px] mx-auto px-6 py-12 md:py-20 xl:p-24">
          
          {/* Header */}
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-10 mb-16 xl:mb-24">
            <div>
              <div className="font-display text-accent text-sm tracking-widest mb-6">03 / PORTFOLIO</div>
              <h1 className="font-display text-6xl md:text-8xl xl:text-[110px] font-bold uppercase leading-[0.85] tracking-tighter text-text-primary">
                SELECTED<br />WORK
              </h1>
            </div>
            
            <div className="flex flex-col gap-8 xl:items-end">
              <p className="font-display text-sm text-text-muted uppercase tracking-widest leading-relaxed max-w-[220px] xl:text-right">
                DIGITAL PRODUCTS,<br />INTERFACES &<br />EXPERIENCES.
              </p>
              
              {/* Filters */}
              <div className="flex flex-col items-start xl:items-end gap-4 mt-4 xl:mt-8">
                <span className="font-display text-[10px] text-text-muted uppercase tracking-widest">Filter Work</span>
                <div className="flex gap-6 border-b border-line/50 pb-2">
                  {filters.map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setActiveFilter(filter)}
                      className={`relative font-display uppercase tracking-widest text-xs transition-colors duration-300 ${activeFilter === filter ? 'text-text-primary' : 'text-text-muted hover:text-text-primary'}`}
                    >
                      {filter}
                      {activeFilter === filter && isClient && (
                        <motion.div 
                          layoutId="activePortfolioFilter" 
                          className={`absolute -bottom-[9px] left-0 right-0 h-[2px] ${filter === 'PROTOTYPE' ? 'bg-accent-secondary' : 'bg-accent'}`} 
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div 
              key={activeFilter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Featured Project */}
              {featuredProject && (
                <div id={`project-${featuredProject.id}`} className="mb-24 xl:mb-32">
                  <div className="flex flex-col md:flex-row gap-8 md:items-end justify-between mb-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-6">
                        <div className={`px-2 py-1 border text-[10px] font-mono tracking-widest uppercase rounded-sm flex items-center gap-2 ${featuredProject.status === 'LIVE' ? 'border-accent/30 text-accent bg-accent/5' : 'border-accent-secondary/30 text-accent-secondary bg-accent-secondary/5'}`}>
                          <div className={`w-1.5 h-1.5 rounded-full ${featuredProject.status === 'LIVE' ? 'bg-accent' : 'bg-accent-secondary'}`} />
                          {featuredProject.status} PROJECT
                        </div>
                      </div>
                      
                      <div className="flex items-baseline gap-6 mb-2">
                        <span className="font-display text-accent text-3xl md:text-4xl font-bold tracking-tighter">
                          {String(featuredProject.id).padStart(2, '0')}
                        </span>
                        <span className="font-display text-text-muted text-sm tracking-widest mb-1">
                          / {String(allProjects.length).padStart(2, '0')}
                        </span>
                      </div>

                      <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold uppercase leading-[0.9] tracking-tight max-w-[500px]">
                        {featuredProject.name.split(' ').map((w, i) => <React.Fragment key={i}>{w}<br/></React.Fragment>)}
                      </h2>
                    </div>
                    
                    <div className="flex flex-col gap-6 max-w-[320px] shrink-0">
                      <div className="flex flex-col gap-2">
                        {featuredProject.techStack.slice(0, 2).map((tech, i) => (
                          <div key={i} className="flex items-center gap-3 font-display text-[10px] text-text-muted uppercase tracking-widest">
                            <span className="w-4 border-t border-line"></span> {tech}
                          </div>
                        ))}
                      </div>
                      <p className="font-sans text-sm text-text-muted leading-relaxed">
                        {featuredProject.mission}
                      </p>
                      <a href={featuredProject.links.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 mt-2 text-accent hover:text-text-primary font-display font-semibold tracking-widest text-xs transition-colors uppercase group w-fit">
                        VIEW PROJECT <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </a>
                    </div>
                  </div>

                  {/* Featured Image */}
                  <a href={featuredProject.links.demo} target="_blank" rel="noopener noreferrer" className="block relative w-full aspect-[16/10] md:aspect-[21/9] rounded-2xl overflow-hidden border border-line bg-bg-secondary group/img shadow-2xl shadow-black/50">
                    <motion.div 
                      className="w-full h-full"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <img 
                        src={featuredProject.image} 
                        alt={featuredProject.name}
                        className="w-full h-full object-cover opacity-90 group-hover/img:opacity-100 transition-opacity duration-700"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="400" fill="%23131316"><rect width="800" height="400" fill="%23131316"/><text x="50%" y="50%" fill="%238A8A93" font-family="sans-serif" font-size="16" text-anchor="middle" dy=".3em">${featuredProject.name} Preview</text></svg>`;
                        }}
                      />
                    </motion.div>
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/20 transition-colors duration-500 flex items-center justify-center">
                      <div className="opacity-0 group-hover/img:opacity-100 transform translate-y-4 group-hover/img:translate-y-0 transition-all duration-300 px-6 py-3 bg-bg-primary/90 text-text-primary text-xs font-display tracking-widest uppercase border border-line backdrop-blur-sm flex items-center gap-2 rounded-full shadow-xl shadow-black">
                        Explore Project <ExternalLink size={14} />
                      </div>
                    </div>
                  </a>
                </div>
              )}

              {/* Project List */}
              <div className="flex flex-col gap-4">
                {listProjects.map((project, idx) => (
                  <a 
                    key={project.id}
                    id={`project-${project.id}`}
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col md:flex-row items-start md:items-center p-4 xl:p-6 bg-[#0E0E11] hover:bg-[#15151A] border border-line/50 hover:border-line rounded-2xl transition-all duration-500 relative overflow-hidden"
                  >
                    {/* Ambient Glow on Hover */}
                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none bg-gradient-to-r ${project.status === 'LIVE' ? 'from-accent' : 'from-accent-secondary'} to-transparent`} />

                    {/* Left: Thumbnail */}
                    <div className="w-full md:w-56 h-40 md:h-28 rounded-lg overflow-hidden border border-line/50 shrink-0 mb-4 md:mb-0 md:mr-8 relative bg-bg-secondary">
                      <img 
                        src={project.image} 
                        alt={project.name}
                        className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="100" fill="%23131316"><rect width="200" height="100" fill="%23131316"/></svg>`;
                        }}
                      />
                    </div>

                    {/* Middle: Status & Title */}
                    <div className="flex-1 flex flex-col xl:flex-row xl:items-center gap-4 xl:gap-8 min-w-0 w-full pr-4">
                      <div className={`w-fit px-2 py-1 border text-[9px] font-mono tracking-widest uppercase rounded-sm flex items-center gap-1 ${project.status === 'LIVE' ? 'border-accent/30 text-accent' : 'border-accent-secondary/30 text-accent-secondary'}`}>
                        {project.status}
                      </div>
                      
                      <div className="flex items-center gap-4 min-w-0">
                        <span className={`font-display text-2xl md:text-3xl font-bold transition-colors duration-300 ${project.status === 'LIVE' ? 'text-accent' : 'text-accent-secondary'} group-hover:text-text-primary`}>
                          {String(project.id).padStart(2, '0')}
                        </span>
                        <h3 className="font-display text-lg md:text-xl font-semibold uppercase truncate text-text-primary group-hover:translate-x-1 transition-all duration-300">
                          {project.name}
                        </h3>
                      </div>
                    </div>

                    {/* Right: Category & Arrow */}
                    <div className="flex items-center justify-between w-full md:w-auto mt-6 md:mt-0 gap-8 pl-12 md:pl-0">
                      <div className="flex flex-col">
                        <span className="font-display text-[10px] text-text-muted uppercase tracking-widest hidden xl:block mb-1">Category</span>
                        <span className="font-display text-xs text-text-muted uppercase max-w-[150px] leading-tight group-hover:text-text-primary transition-colors duration-300">
                          {project.category}
                        </span>
                      </div>
                      
                      <div className="w-10 h-10 rounded-full border border-line flex items-center justify-center shrink-0 group-hover:bg-text-primary group-hover:text-bg-primary transition-all duration-300">
                        <ArrowRight size={16} className="group-hover:-rotate-45 transition-transform duration-300" />
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Closing CTA */}
          <div className="mt-32 xl:mt-48 pt-16 border-t border-line flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-6 h-6 rounded border border-line flex items-center justify-center">
                  <div className="w-2 h-2 bg-text-muted rounded-sm" />
                </div>
                <span className="font-display text-[10px] text-text-muted uppercase tracking-widest">Interested in working together?</span>
              </div>
              <p className="font-sans text-xl md:text-2xl text-text-primary max-w-lg">
                I'm always open to discussing new projects and opportunities.
              </p>
            </div>
            
            <a href="https://wa.me/919022536817" target="_blank" rel="noopener noreferrer" className="group relative overflow-hidden px-8 py-4 border border-line bg-bg-secondary hover:border-accent transition-colors duration-300 flex items-center gap-4">
              <span className="font-display uppercase tracking-widest text-sm text-text-primary group-hover:text-accent transition-colors duration-300 relative z-10">
                START A PROJECT
              </span>
              <ArrowRight size={16} className="text-text-muted group-hover:text-accent group-hover:translate-x-1 transition-all duration-300 relative z-10" />
            </a>
          </div>

        </div>
      </main>
    </div>
  );
}
