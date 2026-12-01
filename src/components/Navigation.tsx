'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { businessConfig } from '@/config/business';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/#services', label: 'Services' },
  { href: '/#projects', label: 'Work' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact Us' },
];

export default function Navigation({
  alwaysVisible = true,
}: {
  alwaysVisible?: boolean;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    handleScroll();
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

  const isVisible = alwaysVisible || scrolled || mobileMenuOpen;

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isVisible
          ? 'bg-[#ecebe7]/95 backdrop-blur-md border-b border-[#DCDAD4] py-4 shadow-[0_2px_12px_rgba(0,0,0,0.02)] opacity-100 translate-y-0'
          : 'opacity-0 -translate-y-full pointer-events-none py-4'
      }`}
    >
      <div className="max-w-editorial mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between gap-4">
        {/* Left: Name / Wordmark */}
        <Link
          href="/"
          className="group flex items-baseline gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7D84EF] rounded-sm"
          aria-label={`${businessConfig.providerName} — Home`}
        >
          <span className="font-serif text-xl sm:text-2xl font-normal text-[#242426] tracking-tight group-hover:text-[#7D84EF] transition-colors duration-200">
            {businessConfig.providerName}
          </span>
          <span className="hidden sm:inline font-handwritten text-[#7D84EF] text-lg font-medium transform -rotate-3 group-hover:rotate-0 transition-transform duration-200">
            (developer)
          </span>
        </Link>

        {/* Right: Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-7 lg:gap-8 text-sm font-medium text-[#666666] font-sans"
          aria-label="Main Navigation"
        >
          {navLinks.map((link) => {
            const isActive =
              link.href !== '/' &&
              !link.href.startsWith('/#') &&
              pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`hover:text-[#242426] transition-colors duration-200 relative py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7D84EF] rounded-sm group ${
                  isActive ? 'text-[#242426] font-semibold' : ''
                }`}
              >
                <span>{link.label}</span>
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-[#7D84EF] transition-all duration-200 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            );
          })}

          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#DCDAD4] hover:border-[#7D84EF] bg-[#FAF8F5] hover:bg-white text-[#242426] hover:text-[#7D84EF] text-xs font-medium uppercase tracking-wider rounded-full transition-all duration-200"
          >
            <span>Start a Project</span>
            <ArrowUpRight size={13} />
          </Link>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#242426] hover:text-[#7D84EF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7D84EF] rounded-sm transition-colors"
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
            className="md:hidden bg-[#FAF8F5] border-b border-[#DCDAD4] shadow-lg overflow-hidden max-h-[85vh] overflow-y-auto"
          >
            <div className="px-6 py-7 flex flex-col gap-6">
              <nav className="flex flex-col gap-3 font-serif text-2xl" aria-label="Mobile Navigation">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-[#242426] hover:text-[#7D84EF] transition-colors py-2 border-b border-[#DCDAD4]/60 flex items-center justify-between"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={18} className="text-[#666666]" />
                  </Link>
                ))}
              </nav>

              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#666666] font-sans font-semibold mb-2.5">
                  Legal &amp; Policies
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs font-sans">
                  {businessConfig.legalPages.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-3 py-2 bg-white border border-[#DCDAD4] rounded-sm text-[#242426] hover:border-[#7D84EF]"
                    >
                      {item.shortLabel}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-1 flex flex-col gap-3">
                <a
                  href={`mailto:${businessConfig.email}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#242426] text-white text-sm font-medium rounded-full"
                >
                  <span>{businessConfig.email}</span>
                  <ArrowUpRight size={15} />
                </a>
                <p className="font-handwritten text-center text-[#7D84EF] text-lg">
                  serving India, UAE (Dubai) &amp; global clients ✦
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
