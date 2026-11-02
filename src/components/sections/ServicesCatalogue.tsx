'use client';

import React, { useState } from 'react';
import {
  Briefcase,
  UtensilsCrossed,
  QrCode,
  ShoppingBag,
  AppWindow,
  Smartphone,
  Sparkles,
  UserCheck,
  Building2,
  Home,
  LayoutGrid,
  FileText,
  CalendarCheck,
  Search,
  Cpu,
  ArrowUpRight,
  CheckCircle2,
  Send,
  ExternalLink,
} from 'lucide-react';

export interface ServiceItem {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  icon: React.ElementType;
  description: string;
  deliverables: string[];
  proofBadge: string;
  proofNote?: string;
  previewUrl?: string;
  tag: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  subtitle: string;
  handwrittenDoodle: string;
  accentColor: string;
  badgeTone: string;
  services: ServiceItem[];
}

export const servicesCatalogueData: ServiceCategory[] = [
  {
    id: 'flagships',
    title: 'Brand Flagships & Commercial Websites',
    subtitle: 'High-conversion, authoritative digital presences built to establish immediate credibility and convert high-value visitors.',
    handwrittenDoodle: 'craft, speed & storytelling',
    accentColor: '#7D84EF',
    badgeTone: 'border-[#7D84EF]/30 bg-[#7D84EF]/10 text-[#545BE8]',
    services: [
      {
        id: 'business-websites',
        name: 'Business Websites',
        categoryId: 'flagships',
        categoryName: 'Brand Flagships',
        icon: Briefcase,
        description:
          'High-performance corporate flagships engineered for companies, exporters, and founders. Designed to communicate market authority, present offerings with clarity, and capture qualified inbound commercial inquiries.',
        deliverables: [
          'Custom responsive design & Next.js SSR architecture',
          'Corporate branding alignment & executive team profiles',
          'Inbound lead capture pipeline with email / webhook dispatch',
          'Lighthouse 95+ performance, security & cross-browser QA',
        ],
        proofBadge: 'Jagdamb Logistics',
        proofNote: 'Commercial Agro-Export Portal',
        previewUrl: 'https://jagdambgloballogistics.vercel.app/',
        tag: 'Commercial Flagship',
      },
      {
        id: 'restaurant-hotel-websites',
        name: 'Restaurant & Hotel Websites',
        categoryId: 'flagships',
        categoryName: 'Hospitality & Dining',
        icon: UtensilsCrossed,
        description:
          'Atmospheric, visually appetizing websites for dining establishments, boutique hotels, and culinary brands. Showcases rich food imagery, live branch timings, location maps, and direct table reservation funnels.',
        deliverables: [
          'High-resolution food & ambiance visual showcase',
          'Live operating hours, Google Maps locator & branch details',
          'Frictionless table reservations & event inquiry intake',
          'Mobile-first layout optimized for hungry on-the-go patrons',
        ],
        proofBadge: "Panu's Momos",
        proofNote: 'Culinary Brand Experience',
        previewUrl: 'https://momo-web.prathmeshbhilare52.workers.dev/',
        tag: 'Hospitality & Dining',
      },
      {
        id: 'portfolio-websites',
        name: 'Portfolio Websites',
        categoryId: 'flagships',
        categoryName: 'Personal Brand',
        icon: UserCheck,
        description:
          'Editorial, personality-infused digital portfolios designed for senior specialists, creators, and consultants. Elevates your body of work through bespoke typography, deep case study breakdowns, and verified career credentials.',
        deliverables: [
          'Bespoke editorial layouts & custom typography pairing',
          'Case study deep-dives with verified metrics & client proofs',
          'Curriculum Vitae download & interactive skills taxonomy',
          'Custom micro-interactions and tactile editorial paper tone',
        ],
        proofBadge: 'Prathmesh Portfolio',
        proofNote: 'Editorial Marginalia Experience',
        tag: 'Editorial Showcase',
      },
      {
        id: 'animated-websites',
        name: 'Animated Websites',
        categoryId: 'flagships',
        categoryName: 'Interactive Motion',
        icon: Sparkles,
        description:
          'Fluid, cinematic web experiences powered by GSAP, ScrollTrigger, and GPU-accelerated motion. Transforms static pages into memorable interactive journeys that captivate modern audiences without sacrificing page speed.',
        deliverables: [
          'Physics-based scroll animations & pinned storytelling scenes',
          'Interactive SVG morphing, hand-drawn vector doodles & ink trails',
          'Zero-jank 60FPS transitions with strict Web Vitals compliance',
          'Full accessibility support with prefers-reduced-motion honor',
        ],
        proofBadge: 'Marginalia GSAP',
        proofNote: 'Scroll-Triggered Motion Suite',
        tag: 'Cinematic Motion',
      },
    ],
  },
  {
    id: 'applications',
    title: 'Custom Web & Mobile Applications',
    subtitle: 'Scalable full-stack software, mobile-first PWAs, and database-driven business platforms engineered for daily production use.',
    handwrittenDoodle: 'scalable code & 0KB app stores',
    accentColor: '#E2455F',
    badgeTone: 'border-[#E2455F]/30 bg-[#E2455F]/10 text-[#C22843]',
    services: [
      {
        id: 'web-applications',
        name: 'Web Applications',
        categoryId: 'applications',
        categoryName: 'Full-Stack Software',
        icon: AppWindow,
        description:
          'Production-grade web software tailored with secure user authentication, complex relational state, dynamic dashboards, and reliable REST / GraphQL backend APIs built for scale.',
        deliverables: [
          'Full-stack Next.js, React & TypeScript production systems',
          'Secure OAuth authentication & role-based access control (RBAC)',
          'Real-time database integration (Supabase, PostgreSQL, Prisma)',
          'Interactive data visualizers, dashboards & responsive state',
        ],
        proofBadge: 'FX Legacy Hub',
        proofNote: 'Financial Education Platform',
        previewUrl: 'https://fx-legacyy.vercel.app/',
        tag: 'Full-Stack Platform',
      },
      {
        id: 'android-applications',
        name: 'Android Applications',
        categoryId: 'applications',
        categoryName: 'Mobile Software',
        icon: Smartphone,
        description:
          'High-performance mobile applications and Progressive Web Apps (PWAs) installable directly on Android devices with 0KB app-store friction, offline storage, and native touch gesture handling.',
        deliverables: [
          'Instant home-screen installation on Android & iOS without app store fees',
          'Service worker background caching for offline responsiveness',
          'Tactile touch swipe gestures, bottom modal sheets & haptics',
          'Seamless background sync and instant over-the-air feature updates',
        ],
        proofBadge: 'Salon PWA',
        proofNote: 'Mobile Specialist Booking PWA',
        previewUrl: 'https://salon-app-orpin-eight.vercel.app/',
        tag: 'Mobile & PWA',
      },
      {
        id: 'custom-business-applications',
        name: 'Custom Business Applications',
        categoryId: 'applications',
        categoryName: 'Operations & AI',
        icon: Cpu,
        description:
          'Tailor-made internal business engines, operational portals, and automated data pipelines designed to replace clumsy spreadsheets and automate mission-critical company workflows.',
        deliverables: [
          'Bespoke operational backends, admin tools & inventory monitors',
          'Third-party software APIs (CRMs, payment gateways, ERP webhooks)',
          'Automated data ingestion, validation pipelines & CSV/PDF exports',
          'Applied AI integration: semantic search & automated text analysis',
        ],
        proofBadge: 'FactVerify AI Engine',
        proofNote: 'Automated Claim Verification',
        tag: 'Enterprise Tooling',
      },
      {
        id: 'ecommerce-websites',
        name: 'E-commerce Websites',
        categoryId: 'applications',
        categoryName: 'Digital Commerce',
        icon: ShoppingBag,
        description:
          'High-converting online retail experiences featuring lightning-fast product filtering, seamless shopping carts, automated inventory tracking, and frictionless checkout funnels.',
        deliverables: [
          'Dynamic product catalog with instant category & tag filtering',
          'Secure payment gateway checkout (Stripe, Razorpay, UPI, Cards)',
          'Automated order confirmation, invoice generation & notification webhooks',
          'Optimized sub-2-second checkout funnel designed to reduce drop-offs',
        ],
        proofBadge: 'Commerce Engine',
        proofNote: 'Conversion-Engineered Checkout',
        tag: 'Digital Commerce',
      },
    ],
  },
  {
    id: 'real-estate',
    title: 'Real Estate & Property Portals',
    subtitle: 'Prestigious architectural showcases, property inventory search engines, and high-intent buyer inquiry capture systems.',
    handwrittenDoodle: 'high-intent property inquiries',
    accentColor: '#2E8555',
    badgeTone: 'border-[#2E8555]/30 bg-[#2E8555]/10 text-[#1B633C]',
    services: [
      {
        id: 'real-estate-developer-websites',
        name: 'Real Estate Developer Websites',
        categoryId: 'real-estate',
        categoryName: 'Builder Portals',
        icon: Building2,
        description:
          'Prestigious digital flagships for real estate developers and builders showcasing upcoming townships, luxury towers, master plans, construction timelines, and RERA certifications.',
        deliverables: [
          'Architectural township & project overview with interactive site plans',
          'Interactive floor plan viewers with specification downloads',
          'RERA compliance documentation, approvals & construction tracker',
          'VIP private site-visit booking & investor brochure request funnels',
        ],
        proofBadge: 'Developer Flagship',
        proofNote: 'Master-Planned Township Showcase',
        tag: 'Developer Flagship',
      },
      {
        id: 'property-listing-websites',
        name: 'Property Listing Websites',
        categoryId: 'real-estate',
        categoryName: 'Brokerage Portals',
        icon: Home,
        description:
          'Feature-rich property search portals and brokerage directories equipped with multi-parameter filtering, interactive neighborhood maps, and instant agent communication channels.',
        deliverables: [
          'Faceted search by BHK, layout configuration, area, and locality',
          'Rich property showcase pages with image galleries and amenity tags',
          'Direct WhatsApp chat integration & instant callback request buttons',
          'Interactive location maps highlighting schools, transit & hospitals',
        ],
        proofBadge: 'Listing Directory',
        proofNote: 'Interactive Property Search',
        tag: 'Search & Directory',
      },
      {
        id: 'project-showcase-galleries',
        name: 'Project Showcase & Galleries',
        categoryId: 'real-estate',
        categoryName: 'Visual Architecture',
        icon: LayoutGrid,
        description:
          'Visual-first presentation galleries and architectural suites with fullscreen image lightboxes, before/after renovation sliders, video flythroughs, and interactive elevation plans.',
        deliverables: [
          'High-resolution masonry galleries with progressive lazy loading',
          'Fullscreen touch lightbox with pinch-to-zoom and keyboard controls',
          'Interactive Before & After sliders for project staging and renovations',
          'Smooth video tour embeds & unit blueprint inspection tools',
        ],
        proofBadge: 'Architectural Gallery',
        proofNote: 'High-Res Presentation Suite',
        tag: 'Visual Media Suite',
      },
    ],
  },
  {
    id: 'growth',
    title: 'Customer Flows, Lead Gen & Local Growth',
    subtitle: 'Frictionless customer conversion tools, automated scheduling engines, and complete search engine dominance.',
    handwrittenDoodle: 'traffic, bookings & inquiries',
    accentColor: '#C06C2E',
    badgeTone: 'border-[#C06C2E]/30 bg-[#C06C2E]/10 text-[#9E531D]',
    services: [
      {
        id: 'digital-menu-cards',
        name: 'Digital Menu Cards',
        categoryId: 'growth',
        categoryName: 'Smart Hospitality',
        icon: QrCode,
        description:
          'Contactless, interactive digital menus accessible in seconds via QR code scanning. Features instant dietary filters, chef specials, appetizing dish photography, and quick ordering.',
        deliverables: [
          'Instant QR code scan launch with zero downloads or registration',
          'Veg / Non-Veg / Vegan / Gluten-free badges & allergen disclosures',
          'Lightweight CMS for effortless dish updates, chef specials & availability',
          'Direct WhatsApp order dispatch or table ordering integration',
        ],
        proofBadge: "Panu's Digital Menu",
        proofNote: 'QR Code Mobile Menu',
        previewUrl: 'https://momo-web.prathmeshbhilare52.workers.dev/',
        tag: 'Smart QR Menu',
      },
      {
        id: 'appointment-scheduling',
        name: 'Appointment Scheduling',
        categoryId: 'growth',
        categoryName: 'Booking Engines',
        icon: CalendarCheck,
        description:
          'Self-service appointment booking platforms with real-time calendar availability, specialist selection, automated calendar sync, and SMS/WhatsApp booking confirmation.',
        deliverables: [
          'Interactive date and time slot selector with live availability checks',
          'Multi-specialist or staff member selection with custom service durations',
          'Automated .ics calendar invitations & instant notification alerts',
          'Rescheduling rules, buffer times, and cancellation policy workflows',
        ],
        proofBadge: 'Salon PWA Booking',
        proofNote: 'Instant Specialist Scheduling',
        previewUrl: 'https://salon-app-orpin-eight.vercel.app/',
        tag: 'Automated Booking',
      },
      {
        id: 'lead-generation-enquiry-forms',
        name: 'Lead Generation & Enquiry Forms',
        categoryId: 'growth',
        categoryName: 'Conversion Funnels',
        icon: FileText,
        description:
          'High-converting, multi-step inquiry funnels engineered with smart progressive disclosure, client-side validation, spam honeypots, and direct webhook routing to your sales team.',
        deliverables: [
          'Multi-step progressive enquiry forms that maximize completion rates',
          'Real-time input validation, smart phone formatting & error states',
          'Instant lead dispatch to Email, WhatsApp, Google Sheets, or CRM webhooks',
          'Built-in spam prevention, honeypot fields & zero-captcha user friction',
        ],
        proofBadge: 'Jagdamb RFQ Funnel',
        proofNote: 'Global Export Trade Pipeline',
        previewUrl: 'https://jagdambgloballogistics.vercel.app/',
        tag: 'Lead Capture',
      },
      {
        id: 'seo-google-business-profile-setup',
        name: 'SEO & Google Business Profile Setup',
        categoryId: 'growth',
        categoryName: 'Search Visibility',
        icon: Search,
        description:
          'End-to-end local and technical search engine optimization paired with official Google Business Profile setup to ensure your business dominates Google Maps and organic search rankings.',
        deliverables: [
          'Complete Google Business Profile (GBP) verification & category optimization',
          'Structured JSON-LD schema markup, OpenGraph social cards & sitemaps',
          'Local citation consistency & automated Google Maps review funnel',
          'Google Search Console & Google Analytics 4 performance tracking setup',
        ],
        proofBadge: 'Technical SEO Suite',
        proofNote: 'Search Engine Architecture',
        tag: 'Organic Growth',
      },
    ],
  },
];

export default function ServicesCatalogue({
  onContact,
  isStandalone = false,
}: {
  onContact?: () => void;
  isStandalone?: boolean;
}) {
  const [activeTab, setActiveTab] = useState<string>('all');

  const filterTabs = [
    { id: 'all', label: 'All Services', count: 15 },
    { id: 'flagships', label: 'Websites & Flagships', count: 4 },
    { id: 'applications', label: 'Web & Mobile Apps', count: 4 },
    { id: 'real-estate', label: 'Real Estate Portals', count: 3 },
    { id: 'growth', label: 'Growth & Booking Tools', count: 4 },
  ];

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onContact) {
      onContact();
    } else {
      const contactEl = document.getElementById('thanks') || document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.href = 'mailto:prathmeshbhilare52@gmail.com';
      }
    }
  };

  const displayedCategories =
    activeTab === 'all'
      ? servicesCatalogueData
      : servicesCatalogueData.filter((cat) => cat.id === activeTab);

  return (
    <div
      id="services"
      className={`w-full max-w-[1480px] mx-auto ${
        isStandalone ? 'py-16 sm:py-24 px-4 sm:px-8 lg:px-12' : ''
      }`}
    >
      {/* Editorial Header */}
      <div className="mb-12 sm:mb-16 pb-8 border-b border-[#242426]/12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-handwritten text-[#7D84EF] text-2xl font-medium">
                ~ universal solutions
              </span>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-sans font-semibold tracking-wider uppercase border border-[#7D84EF]/30 bg-[#7D84EF]/10 text-[#545BE8]">
                Complete Catalogue
              </span>
            </div>

            <div className="relative inline-block">
              <h2 className="font-serif text-[clamp(42px,5.8vw,88px)] leading-[0.96] text-[#242426] tracking-tight">
                Services Catalogue.
              </h2>
              {/* Handwritten underline flourish */}
              <svg
                className="w-full max-w-[320px] h-4 mt-2 text-[#7D84EF]"
                viewBox="0 0 300 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 14C85 4 195 2 296 12M50 16C120 18 210 16 260 14"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <p className="mt-4 text-sm sm:text-base font-sans font-light text-[#242426]/70 max-w-2xl leading-relaxed">
              Explore 15 specialized capabilities across commercial websites, full-stack software,
              real estate portals, and automated customer growth tools. Built with clean code,
              measurable performance, and direct founder collaboration.
            </p>
          </div>

          {/* Quick handwritten note card */}
          <div className="hidden lg:block bg-white/70 backdrop-blur-sm border border-[#242426]/10 p-5 rounded-xl max-w-xs shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
            <span className="font-handwritten text-[#7D84EF] text-xl block mb-1">
              (engineered for results)
            </span>
            <p className="text-xs font-sans text-[#242426]/75 leading-relaxed">
              Every digital solution is custom architected with Next.js, TypeScript, and modern APIs.
              Clean architecture with zero templates or bloat.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 mt-8 overflow-x-auto pb-2 scrollbar-none">
          {filterTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-sans whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#242426] text-white shadow-sm font-medium'
                    : 'bg-white/80 hover:bg-white text-[#242426]/80 border border-[#242426]/10'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.2 rounded-full ${
                    isActive ? 'bg-white/20 text-white' : 'bg-[#242426]/5 text-[#242426]/60'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Services Grid Organized by Distinct Categories */}
      <div className="space-y-16 sm:space-y-20">
        {displayedCategories.map((category) => (
          <div key={category.id} className="relative">
            {/* Category Header Bar */}
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-8 border-b border-[#242426]/12">
              <div className="flex items-baseline gap-3 flex-wrap">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: category.accentColor }}
                />
                <h3 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal tracking-tight">
                  {category.title}
                </h3>
                <span className="font-handwritten text-lg text-[#7D84EF]">
                  ~ {category.handwrittenDoodle}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-sans text-[#242426]/65 max-w-md">
                {category.subtitle}
              </p>
            </div>

            {/* Grid of Service Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6 sm:gap-8">
              {category.services.map((service, sIdx) => {
                const IconComponent = service.icon;
                return (
                  <div
                    key={service.id}
                    className="group bg-white border border-[#242426]/12 hover:border-[#7D84EF] rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_12px_36px_rgba(0,0,0,0.06)] relative overflow-hidden"
                  >
                    {/* Top Accent Stripe on hover */}
                    <div
                      className="absolute top-0 left-0 right-0 h-1 transition-transform duration-300 transform origin-left scale-x-0 group-hover:scale-x-100"
                      style={{ backgroundColor: category.accentColor }}
                    />

                    <div>
                      {/* Top Bar: Icon + Category Badge + Service Sequence */}
                      <div className="flex items-start justify-between gap-4 mb-5">
                        <div className="flex items-center gap-3.5">
                          <div
                            className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105"
                            style={{
                              backgroundColor: `${category.accentColor}14`,
                              color: category.accentColor,
                            }}
                          >
                            <IconComponent size={24} strokeWidth={1.8} />
                          </div>

                          <div>
                            <span
                              className={`inline-block px-2 py-0.5 rounded-md text-[11px] font-sans font-medium uppercase tracking-wider border ${category.badgeTone}`}
                            >
                              {service.tag}
                            </span>
                          </div>
                        </div>

                        {/* Sequence indicator in handwritten script */}
                        <span className="font-handwritten text-[#7D84EF] text-xl font-medium opacity-80">
                          #{String(sIdx + 1).padStart(2, '0')}
                        </span>
                      </div>

                      {/* Service Title */}
                      <h4 className="font-serif text-2xl sm:text-[26px] text-[#242426] font-normal tracking-tight mb-3">
                        {service.name}
                      </h4>

                      {/* Concise Description */}
                      <p className="text-sm font-sans font-light text-[#242426]/75 leading-relaxed mb-6">
                        {service.description}
                      </p>

                      {/* Key Deliverables */}
                      <div className="pt-4 border-t border-[#242426]/8 mb-6">
                        <span className="text-[11px] uppercase tracking-wider font-sans font-semibold text-[#242426]/90 block mb-2.5">
                          Key Deliverables:
                        </span>
                        <ul className="space-y-2">
                          {service.deliverables.map((item, dIdx) => (
                            <li
                              key={dIdx}
                              className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#242426]/80 font-sans leading-relaxed"
                            >
                              <CheckCircle2
                                size={15}
                                className="text-[#7D84EF] shrink-0 mt-0.5"
                                strokeWidth={2}
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Bottom Metadata & Genuine Project Proof */}
                    <div className="pt-4 border-t border-[#242426]/8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-sans">
                      {/* Real Project Proof Badge */}
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-[#242426]/50 uppercase tracking-wider">
                          Proven in:
                        </span>
                        {service.previewUrl ? (
                          <a
                            href={service.previewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#242426] hover:text-[#7D84EF] transition-colors underline decoration-[#242426]/30 underline-offset-2"
                          >
                            <span>{service.proofBadge}</span>
                            <ExternalLink size={12} className="shrink-0 text-[#7D84EF]" />
                          </a>
                        ) : (
                          <span className="font-medium text-[#242426] bg-[#242426]/5 px-2 py-0.5 rounded-md">
                            {service.proofBadge}
                          </span>
                        )}
                      </div>

                      {/* Direct Inquire CTA */}
                      <button
                        onClick={handleContactClick}
                        className="inline-flex items-center gap-1 text-[#7D84EF] hover:text-[#545BE8] font-medium transition-colors cursor-pointer group/link self-start sm:self-auto"
                      >
                        <span>Discuss Scope</span>
                        <ArrowUpRight
                          size={14}
                          className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                        />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Required Bottom CTA Block */}
      <div className="mt-20 sm:mt-28 bg-[#242426] text-[#ECEBE7] rounded-3xl p-8 sm:p-14 lg:p-16 relative overflow-hidden shadow-[0_20px_60px_rgba(36,36,38,0.18)]">
        {/* Subtle background grain & glowing periwinkle radial blur */}
        <div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#7D84EF]/20 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#E2455F]/15 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
          {/* Handwritten lead-in note */}
          <span className="font-handwritten text-[#858BFF] text-2xl sm:text-3xl font-medium mb-3 block transform -rotate-1">
            ~ open for new collaborations
          </span>

          {/* Exact required heading */}
          <h3 className="font-serif text-[clamp(32px,5vw,62px)] leading-[1.05] text-[#ECEBE7] font-normal tracking-tight mb-4">
            Let&apos;s Build Something Great Together!
          </h3>

          {/* Exact required subtext */}
          <p className="text-sm sm:text-lg font-sans font-light text-[#ECEBE7]/80 max-w-xl mx-auto mb-8 sm:mb-10 leading-relaxed">
            Have a project in mind? Let&apos;s discuss your requirements and build the right digital solution.
          </p>

          {/* Exact required CTA button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <button
              onClick={handleContactClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#7D84EF] hover:bg-[#686FEF] text-white font-sans font-medium text-base shadow-[0_8px_24px_rgba(125,132,239,0.35)] hover:shadow-[0_12px_32px_rgba(125,132,239,0.5)] transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Get in Touch</span>
              <Send size={18} />
            </button>

            <a
              href="mailto:prathmeshbhilare52@gmail.com"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white/10 hover:bg-white/15 text-[#ECEBE7] font-sans font-medium text-base border border-white/15 transition-all duration-200 cursor-pointer"
            >
              <span>prathmeshbhilare52@gmail.com</span>
              <ArrowUpRight size={16} />
            </a>
          </div>

          {/* Reassurance notes */}
          <div className="mt-8 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs font-sans text-[#ECEBE7]/60">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#2E8555]" />
              Direct developer communication
            </span>
            <span className="hidden sm:inline opacity-40">•</span>
            <span>Zero agency overhead</span>
            <span className="hidden sm:inline opacity-40">•</span>
            <span>Serving founders &amp; teams globally</span>
          </div>
        </div>
      </div>
    </div>
  );
}
