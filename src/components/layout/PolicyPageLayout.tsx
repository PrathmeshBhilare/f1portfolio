import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, FileText } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { businessConfig } from '@/config/business';

export interface TocItem {
  id: string;
  number: string;
  title: string;
}

interface PolicyPageLayoutProps {
  eyebrow: string;
  title: string;
  handwrittenNote?: string;
  subtitle: string;
  lastUpdated?: string;
  tocItems?: TocItem[];
  currentPath: string;
  children: React.ReactNode;
}

export default function PolicyPageLayout({
  eyebrow,
  title,
  handwrittenNote,
  subtitle,
  lastUpdated = businessConfig.policyLastUpdated,
  tocItems = [],
  currentPath,
  children,
}: PolicyPageLayoutProps) {
  const hasToc = tocItems.length > 0;

  return (
    <div className="min-h-screen flex flex-col bg-[#ecebe7] text-[#242426] selection:bg-[#7D84EF] selection:text-white">
      <Navigation alwaysVisible={true} />

      <main id="main-content" className="flex-1">
        {/* Editorial Page Header */}
        <section className="border-b border-[#DCDAD4] bg-[#ecebe7]">
          <div className="max-w-editorial mx-auto px-6 sm:px-10 lg:px-14 pt-10 pb-12 sm:pt-14 sm:pb-16">
            {/* Breadcrumb back to Portfolio */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-sans font-medium text-[#666666] hover:text-[#242426] transition-colors"
              >
                <ArrowLeft size={14} className="text-[#7D84EF]" />
                <span>Back to Portfolio</span>
              </Link>

              <span className="text-xs font-sans text-[#666666] bg-[#FAF8F5] border border-[#DCDAD4] px-3 py-1 rounded-full">
                Last Updated: {lastUpdated}
              </span>
            </div>

            {/* Eyebrow & Handwritten Margin Note */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="text-xs uppercase tracking-[0.2em] font-sans font-semibold text-[#666666]">
                {eyebrow}
              </span>
              {handwrittenNote && (
                <>
                  <span className="w-6 h-[1px] bg-[#DCDAD4]" />
                  <span className="font-handwritten text-[#7D84EF] text-2xl font-medium">
                    {handwrittenNote}
                  </span>
                </>
              )}
            </div>

            {/* Main Serif Heading */}
            <h1 className="font-serif text-[clamp(40px,6vw,78px)] leading-[0.98] tracking-tight text-[#242426] font-normal max-w-4xl">
              {title}
            </h1>

            {/* Periwinkle Underline */}
            <svg
              className="w-48 sm:w-64 h-4 mt-3 text-[#7D84EF]"
              viewBox="0 0 260 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 11C70 4 170 3 256 10"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>

            <p className="mt-5 text-base sm:text-lg font-sans font-light text-[#242426]/80 max-w-3xl leading-relaxed">
              {subtitle}
            </p>
          </div>
        </section>

        {/* Body Area */}
        <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF8F5]">
          <div className="max-w-editorial mx-auto px-6 sm:px-10 lg:px-14">
            {hasToc ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                {/* Sticky Table of Contents */}
                <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
                  <div className="bg-white border border-[#DCDAD4] rounded-xl p-6 sm:p-7">
                    <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#DCDAD4]">
                      <span className="text-xs uppercase tracking-[0.18em] font-sans font-semibold text-[#242426]">
                        Table of Contents
                      </span>
                      <FileText size={15} className="text-[#7D84EF]" />
                    </div>
                    <nav aria-label="Section Navigation">
                      <ol className="space-y-2.5 text-sm font-sans">
                        {tocItems.map((item) => (
                          <li key={item.id}>
                            <a
                              href={`#${item.id}`}
                              className="flex items-baseline gap-2.5 text-[#666666] hover:text-[#7D84EF] transition-colors py-0.5 leading-snug"
                            >
                              <span className="font-handwritten text-[#7D84EF] text-lg font-medium shrink-0 w-6">
                                {item.number}
                              </span>
                              <span>{item.title}</span>
                            </a>
                          </li>
                        ))}
                      </ol>
                    </nav>
                  </div>

                  {/* Quick Provider Verification Card */}
                  <div className="bg-[#ecebe7]/70 border border-[#DCDAD4] rounded-xl p-6 text-xs font-sans text-[#666666] space-y-2">
                    <p className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#242426]">
                      Service Provider
                    </p>
                    <p className="font-medium text-[#242426] text-sm">
                      {businessConfig.providerName}
                    </p>
                    <p>{businessConfig.businessType}</p>
                    <p>
                      Email:{' '}
                      <a
                        href={`mailto:${businessConfig.email}`}
                        className="text-[#242426] underline decoration-[#DCDAD4] hover:text-[#7D84EF]"
                      >
                        {businessConfig.email}
                      </a>
                    </p>
                    <p>
                      Phone / WhatsApp:{' '}
                      <a
                        href={`tel:+${businessConfig.phoneRaw}`}
                        className="text-[#242426] underline decoration-[#DCDAD4] hover:text-[#7D84EF]"
                      >
                        {businessConfig.phoneDisplay}
                      </a>
                    </p>
                  </div>
                </aside>

                {/* Main Policy Article */}
                <div className="lg:col-span-8 space-y-8">
                  <article className="bg-white border border-[#DCDAD4] rounded-xl p-6 sm:p-10 lg:p-12 space-y-10 text-[#242426]">
                    {children}
                  </article>

                  {/* Related Policies Cross-Navigation */}
                  <RelatedPoliciesStrip currentPath={currentPath} />
                </div>
              </div>
            ) : (
              <div className="space-y-12">
                {children}
                <RelatedPoliciesStrip currentPath={currentPath} />
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function RelatedPoliciesStrip({ currentPath }: { currentPath: string }) {
  const otherPages = businessConfig.legalPages.filter((p) => p.href !== currentPath);

  return (
    <div className="bg-white border border-[#DCDAD4] rounded-xl p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-[#DCDAD4]">
        <div>
          <span className="text-xs uppercase tracking-[0.18em] font-sans font-semibold text-[#242426] block">
            Related Business &amp; Compliance Pages
          </span>
        </div>
        <span className="font-handwritten text-[#7D84EF] text-xl">
          clear terms &amp; transparency
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {otherPages.map((page) => (
          <Link
            key={page.href}
            href={page.href}
            className="group p-4 bg-[#FAF8F5] hover:bg-white border border-[#DCDAD4] hover:border-[#7D84EF] rounded-lg transition-colors flex flex-col justify-between gap-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-serif text-lg text-[#242426] group-hover:text-[#7D84EF] transition-colors">
                {page.shortLabel}
              </span>
              <ArrowUpRight
                size={15}
                className="text-[#666666] group-hover:text-[#7D84EF] shrink-0"
              />
            </div>
            <p className="text-xs font-sans text-[#666666] leading-relaxed">
              {page.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
