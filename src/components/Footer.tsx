'use client';

import React from 'react';
import { ArrowUp } from 'lucide-react';
import {
  GithubIcon,
  LinkedinIcon,
  TwitterIcon,
  InstagramIcon,
} from '@/components/Icons';
import { CurvedArrowDown } from '@/components/HandDrawnAnnotations';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-bg-secondary text-text-primary border-t border-line py-16 sm:py-20">
      <div className="max-w-editorial mx-auto px-6 sm:px-10 lg:px-14">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-12 border-b border-line">
          {/* Brand & Editorial Note */}
          <div className="max-w-md">
            <span className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-text-primary block mb-2">
              Prathmesh Bhilare
            </span>
            <span className="font-handwritten text-accent text-xl font-medium block mb-3">
              ✦ thank you for taking the time to explore
            </span>
            <p className="text-xs sm:text-sm text-text-muted font-sans leading-relaxed font-light">
              Independent Full-stack Developer &amp; AI/ML Engineer. Crafting thoughtful digital products,
              web applications, and machine learning solutions for businesses worldwide.
            </p>
          </div>

          {/* Back to Top */}
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2.5 font-handwritten text-accent hover:text-accent-hover text-2xl transition-colors select-none self-start md:self-end"
            aria-label="Back to top of page"
          >
            <span>back to top</span>
            <div className="w-8 h-8 rounded-full border border-line bg-white flex items-center justify-center group-hover:border-accent transition-colors shadow-sm">
              <ArrowUp size={14} className="text-text-primary group-hover:text-accent group-hover:-translate-y-0.5 transition-all" />
            </div>
          </button>
        </div>

        {/* Bottom Metadata & Links */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-text-muted font-sans">
          
          <nav className="flex flex-wrap gap-6" aria-label="Footer Navigation">
            <a href="#home" className="hover:text-text-primary transition-colors">
              Home
            </a>
            <a href="#work" className="hover:text-text-primary transition-colors">
              Work
            </a>
            <a href="#services" className="hover:text-text-primary transition-colors">
              What I Do
            </a>
            <a href="#about" className="hover:text-text-primary transition-colors">
              About
            </a>
            <a href="#process" className="hover:text-text-primary transition-colors">
              Process
            </a>
            <a href="#contact" className="hover:text-text-primary transition-colors">
              Contact
            </a>
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-4 text-text-muted">
            <a
              href="https://github.com/PrathmeshBhilare"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-line bg-white hover:border-accent hover:text-accent rounded-full transition-colors"
              aria-label="GitHub Profile"
            >
              <GithubIcon size={14} />
            </a>
            <a
              href="https://www.linkedin.com/in/prathmesh-bhilare-a81159253/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-line bg-white hover:border-accent hover:text-accent rounded-full transition-colors"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon size={14} />
            </a>
            <a
              href="https://x.com/BTCxknight"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-line bg-white hover:border-accent hover:text-accent rounded-full transition-colors"
              aria-label="X / Twitter Profile"
            >
              <TwitterIcon size={14} />
            </a>
            <a
              href="https://www.instagram.com/prathmeshbuilds?cplk=d3dhN2Rxcng0Mng5"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-line bg-white hover:border-accent hover:text-accent rounded-full transition-colors"
              aria-label="Instagram Profile"
            >
              <InstagramIcon size={14} />
            </a>
          </div>

          <div>
            &copy; {new Date().getFullYear()} Prathmesh Bhilare. All rights reserved.
          </div>
        </div>

      </div>
    </footer>
  );
}
