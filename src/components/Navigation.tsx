'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Lock background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-line/70 py-4 shadow-[0_2px_12px_rgba(0,0,0,0.02)] opacity-100 translate-y-0'
          : 'opacity-0 -translate-y-full pointer-events-none py-4'
      }`}
    >
      <div className="max-w-editorial mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between">
        {/* Left: Name / Wordmark */}
        <Link
          href="/"
          className="group flex items-baseline gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
          aria-label="Prathmesh Bhilare — Home"
        >
          <span className="font-serif text-2xl sm:text-2xl font-normal text-text-primary tracking-tight group-hover:text-accent transition-colors duration-200">
            Prathmesh Bhilare
          </span>
          <span className="hidden sm:inline font-handwritten text-accent text-lg font-medium transform -rotate-3 group-hover:rotate-0 transition-transform duration-200">
            (developer)
          </span>
        </Link>

        {/* Right: Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-9 text-sm font-medium text-text-muted font-sans"
          aria-label="Main Navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-text-primary transition-colors duration-200 relative py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm group"
            >
              <span>{link.label}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-accent transition-all duration-200 group-hover:w-full" />
            </a>
          ))}

          <a
            href="mailto:prathmeshbhilare52@gmail.com"
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-line hover:border-accent bg-bg-secondary hover:bg-white text-text-primary hover:text-accent text-xs font-medium uppercase tracking-wider rounded-full transition-all duration-200 shadow-none hover:shadow-sm"
          >
            <span>Say Hello</span>
            <ArrowUpRight size={13} />
          </a>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-text-primary hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm transition-colors"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden bg-white border-b border-line shadow-lg overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              <nav className="flex flex-col gap-4 font-serif text-2xl">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-text-primary hover:text-accent transition-colors py-2 border-b border-line/40 flex items-center justify-between"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={18} className="text-text-muted" />
                  </a>
                ))}
              </nav>

              <div className="pt-2 flex flex-col gap-3">
                <a
                  href="mailto:prathmeshbhilare52@gmail.com"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-text-primary text-white text-sm font-medium rounded-full"
                >
                  <span>prathmeshbhilare52@gmail.com</span>
                  <ArrowUpRight size={15} />
                </a>
                <p className="font-handwritten text-center text-accent text-lg">
                  available for freelance &amp; full-time work ✦
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
