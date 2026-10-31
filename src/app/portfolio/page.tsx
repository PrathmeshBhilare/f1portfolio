import React from 'react';
import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Projects from '@/components/sections/Projects';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Project Archive | Prathmesh Bhilare — Independent Developer',
  description:
    'Complete catalog of client websites, full-stack web applications, mobile PWAs, and AI systems built by Prathmesh Bhilare.',
};

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary selection:bg-accent selection:text-bg-primary">
      <Navigation />
      <main id="main-content">
        <Projects />
      </main>
      <Footer />
    </div>
  );
}
