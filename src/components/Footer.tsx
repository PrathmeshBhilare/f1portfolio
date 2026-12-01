'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUp, Mail, Phone, MapPin, Globe } from 'lucide-react';
import {
  GithubIcon,
  LinkedinIcon,
  InstagramIcon,
} from '@/components/Icons';
import { businessConfig } from '@/config/business';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#FAF8F5] text-[#242426] border-t border-[#DCDAD4] py-14 sm:py-20">
      <div className="max-w-editorial mx-auto px-6 sm:px-10 lg:px-14">
        {/* Top Grid: Brand Identity + Navigation + Legal & Policies + Contact */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#DCDAD4]">
          {/* Brand & Service Summary */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-[#242426] hover:text-[#7D84EF] transition-colors inline-block mb-2"
            >
              {businessConfig.providerName}
            </Link>
            <span className="font-handwritten text-[#7D84EF] text-xl font-medium block mb-3">
              ✦ independent website &amp; software development
            </span>
            <p className="text-xs sm:text-sm text-[#666666] font-sans leading-relaxed font-light max-w-md mb-5">
              {businessConfig.businessType}. Designing and building custom business websites,
              e-commerce stores, web &amp; Android applications, CRM systems, and automation workflows
              for clients in {businessConfig.targetMarkets.join(', ')}.
            </p>

            {/* Verified Direct Details */}
            <div className="space-y-2 text-xs text-[#666666] font-sans">
              <a
                href={`mailto:${businessConfig.email}`}
                className="flex items-center gap-2 hover:text-[#242426] transition-colors w-fit"
              >
                <Mail size={13} className="text-[#7D84EF] shrink-0" />
                <span>{businessConfig.email}</span>
              </a>
              <a
                href={`tel:+${businessConfig.phoneRaw}`}
                className="flex items-center gap-2 hover:text-[#242426] transition-colors w-fit"
              >
                <Phone size={13} className="text-[#7D84EF] shrink-0" />
                <span>{businessConfig.phoneDisplay} (Phone / WhatsApp)</span>
              </a>
              <div className="flex items-center gap-2">
                <MapPin size={13} className="text-[#7D84EF] shrink-0" />
                <span>
                  {businessConfig.placeholders.officeAddress
                    ? businessConfig.placeholders.officeAddress
                    : `${businessConfig.region} (Digital Delivery Worldwide)`}
                </span>
              </div>
              <a
                href={businessConfig.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#242426] transition-colors w-fit"
              >
                <Globe size={13} className="text-[#7D84EF] shrink-0" />
                <span>{businessConfig.portfolioUrl}</span>
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.18em] font-sans font-semibold text-[#242426] mb-4">
              Explore
            </h3>
            <nav className="flex flex-col gap-2.5 text-sm font-sans text-[#666666]" aria-label="Footer Exploration Links">
              <Link href="/" className="hover:text-[#242426] transition-colors w-fit">
                Home Portfolio
              </Link>
              <Link href="/#services" className="hover:text-[#242426] transition-colors w-fit">
                Services Catalogue
              </Link>
              <Link href="/#projects" className="hover:text-[#242426] transition-colors w-fit">
                Featured Projects
              </Link>
              <Link href="/portfolio" className="hover:text-[#242426] transition-colors w-fit">
                Project Archive
              </Link>
              <Link href="/about" className="hover:text-[#242426] transition-colors w-fit">
                About the Practice
              </Link>
              <Link href="/contact" className="hover:text-[#242426] transition-colors w-fit">
                Start a Conversation
              </Link>
            </nav>
          </div>

          {/* Required Legal & Policies Section */}
          <div className="md:col-span-4">
            <h3 className="text-xs uppercase tracking-[0.18em] font-sans font-semibold text-[#242426] mb-4">
              Legal &amp; Policies
            </h3>
            <nav className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2.5 text-sm font-sans text-[#666666]" aria-label="Legal & Policies">
              {businessConfig.legalPages.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-[#7D84EF] transition-colors w-fit underline-offset-4 hover:underline"
                >
                  {item.shortLabel}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom Metadata, Socials & Back to Top */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-[#666666] font-sans">
          <div>
            &copy; {new Date().getFullYear()} {businessConfig.providerName}. Independent Software &amp; Web Development Services.
          </div>

          <div className="flex items-center gap-3">
            <a
              href={businessConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-[#DCDAD4] bg-white hover:border-[#7D84EF] hover:text-[#7D84EF] rounded-full transition-colors"
              aria-label="GitHub Profile"
            >
              <GithubIcon size={14} />
            </a>
            <a
              href={businessConfig.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-[#DCDAD4] bg-white hover:border-[#7D84EF] hover:text-[#7D84EF] rounded-full transition-colors"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon size={14} />
            </a>
            <a
              href={businessConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#DCDAD4] bg-white hover:border-[#7D84EF] hover:text-[#7D84EF] rounded-full transition-colors"
              aria-label={`Instagram ${businessConfig.instagramHandle}`}
            >
              <InstagramIcon size={14} />
              <span>{businessConfig.instagramHandle}</span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="ml-2 group inline-flex items-center gap-2 font-handwritten text-[#7D84EF] hover:text-[#545BE8] text-xl transition-colors select-none"
              aria-label="Back to top of page"
            >
              <span>back to top</span>
              <span className="w-7 h-7 rounded-full border border-[#DCDAD4] bg-white flex items-center justify-center group-hover:border-[#7D84EF] transition-colors">
                <ArrowUp size={13} className="text-[#242426] group-hover:text-[#7D84EF]" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
