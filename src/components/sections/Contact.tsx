'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MessageSquare,
  ArrowUpRight,
  Check,
  Copy,
  Clock,
  MapPin,
  Sparkles,
} from 'lucide-react';
import {
  GithubIcon,
  LinkedinIcon,
  TwitterIcon,
  InstagramIcon,
} from '@/components/Icons';
import {
  CurvedArrowRight,
  HandDrawnCircle,
  SketchStar,
} from '@/components/HandDrawnAnnotations';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const email = 'prathmeshbhilare52@gmail.com';
  const whatsappUrl = 'https://wa.me/919022536817?text=Hi%20Prathmesh,%20I%20would%20like%20to%20discuss%20a%20project.';
  const mailtoUrl = `mailto:${email}?subject=Project%20Inquiry%20via%20Portfolio&body=Hi%20Prathmesh,%0A%0AI%20would%20like%20to%20discuss%20a%20project.%0A%0A`;

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-24 sm:py-36 bg-bg-primary text-text-primary border-t border-line">
      <div className="max-w-editorial mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="font-serif text-lg font-normal text-accent">06</span>
          <span className="w-8 h-[1px] bg-line" />
          <span className="text-xs uppercase tracking-[0.2em] font-sans font-medium text-text-muted">
            Get In Touch
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Heading & Large Email Display */}
          <div className="lg:col-span-7">
            <h2 className="font-serif marginalia-section-title font-normal text-text-primary tracking-tight mb-6">
              Have an idea <br />
              <span className="italic font-normal text-accent underline decoration-accent-coral/40 decoration-wavy decoration-2 underline-offset-8">
                worth building?
              </span>
            </h2>

            <p className="text-base sm:text-lg md:text-xl text-text-muted font-sans font-light leading-relaxed max-w-xl mb-8">
              Let&apos;s turn your next idea into something useful. Whether you need a full web application,
              a business flagship, or an AI tool, I&apos;m always glad to talk scope and possibilities.
            </p>

            {/* Handwritten Note with Arrow */}
            <div className="flex items-center gap-3 mb-8">
              <span className="font-handwritten text-accent text-2xl font-medium">
                feel free to reach out directly →
              </span>
              <SketchStar className="w-5 h-5 text-accent-coral" color="#E2455F" />
            </div>

            {/* Prominent Email Box */}
            <div className="p-6 sm:p-8 bg-bg-secondary border border-line rounded-sm mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-widest font-sans font-medium text-text-muted block mb-1">
                  Direct Email Address
                </span>
                <a
                  href={mailtoUrl}
                  className="font-serif text-xl sm:text-2xl text-text-primary hover:text-accent transition-colors font-medium break-all"
                >
                  {email}
                </a>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-line hover:border-text-primary bg-white text-text-primary text-xs font-sans font-medium rounded-full transition-all active:scale-95 shadow-sm"
                  title="Copy email to clipboard"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check size={14} className="text-emerald-600" />
                      <span className="text-emerald-700">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center gap-1 px-4 py-2 bg-text-primary hover:bg-accent text-white text-xs font-sans font-medium rounded-full transition-all active:scale-95 shadow-sm"
                >
                  <span>Open Email</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>

            {/* Communication Expectations */}
            <div className="flex flex-wrap items-center gap-6 text-xs text-text-muted font-sans">
              <span className="flex items-center gap-2">
                <Clock size={13} className="text-accent" />
                Response time: under 12 hours
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={13} className="text-accent" />
                Maharashtra, India (UTC +5:30)
              </span>
            </div>
          </div>

          {/* Right Column: Channels & Socials */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* WhatsApp Direct Card */}
            <div className="p-6 sm:p-8 bg-white border border-line rounded-sm shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs uppercase tracking-widest font-sans font-semibold text-text-muted">
                  Instant Messaging
                </span>
                <span className="font-handwritten text-emerald-600 text-lg">
                  fastest response ✦
                </span>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl text-text-primary font-normal mb-2">
                Chat on WhatsApp
              </h3>
              <p className="text-xs text-text-muted font-sans leading-relaxed mb-6">
                Prefer a quick casual chat or voice note to discuss your project? Feel free to reach out anytime.
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between w-full p-3.5 bg-bg-secondary hover:bg-emerald-50 border border-line hover:border-emerald-500/40 rounded-sm text-xs font-sans font-medium text-text-primary transition-all duration-200 group"
              >
                <span className="flex items-center gap-2">
                  <MessageSquare size={16} className="text-emerald-600" />
                  <span>+91 9022536817</span>
                </span>
                <ArrowUpRight size={14} className="text-text-muted group-hover:text-emerald-700 transition-colors" />
              </a>
            </div>

            {/* Verified Public Profiles Card */}
            <div className="p-6 sm:p-8 bg-white border border-line rounded-sm shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
              <span className="text-xs uppercase tracking-widest font-sans font-semibold text-text-muted block mb-4">
                Verified Channels &amp; Code
              </span>

              <div className="grid grid-cols-2 gap-3 text-xs font-sans">
                <a
                  href="https://github.com/PrathmeshBhilare"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-bg-secondary border border-line hover:border-accent rounded-sm flex items-center justify-between group transition-colors"
                >
                  <span className="flex items-center gap-2 text-text-primary group-hover:text-accent">
                    <GithubIcon size={14} />
                    GitHub
                  </span>
                  <ArrowUpRight size={13} className="text-text-muted group-hover:text-accent transition-colors" />
                </a>

                <a
                  href="https://www.linkedin.com/in/prathmesh-bhilare-a81159253/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-bg-secondary border border-line hover:border-accent rounded-sm flex items-center justify-between group transition-colors"
                >
                  <span className="flex items-center gap-2 text-text-primary group-hover:text-accent">
                    <LinkedinIcon size={14} />
                    LinkedIn
                  </span>
                  <ArrowUpRight size={13} className="text-text-muted group-hover:text-accent transition-colors" />
                </a>

                <a
                  href="https://x.com/BTCxknight"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-bg-secondary border border-line hover:border-accent rounded-sm flex items-center justify-between group transition-colors"
                >
                  <span className="flex items-center gap-2 text-text-primary group-hover:text-accent">
                    <TwitterIcon size={14} />
                    X / Twitter
                  </span>
                  <ArrowUpRight size={13} className="text-text-muted group-hover:text-accent transition-colors" />
                </a>

                <a
                  href="https://www.instagram.com/prathmeshbuilds?cplk=d3dhN2Rxcng0Mng5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-bg-secondary border border-line hover:border-accent rounded-sm flex items-center justify-between group transition-colors"
                >
                  <span className="flex items-center gap-2 text-text-primary group-hover:text-accent">
                    <InstagramIcon size={14} />
                    Instagram
                  </span>
                  <ArrowUpRight size={13} className="text-text-muted group-hover:text-accent transition-colors" />
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
