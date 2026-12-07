'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export interface ProjectReference {
  name: string;
  label: string;
  url: string;
}

export interface EditorialService {
  number: string;
  id: string;
  title: string;
  shortDescription: string;
  detailedDescription: string;
  deliverables: string[];
  technologies: string[];
  examples?: ProjectReference[];
}

export interface ServiceGroup {
  number: string;
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  services: EditorialService[];
}

export const editorialServiceGroups: ServiceGroup[] = [
  {
    number: '01',
    id: 'websites-digital-presence',
    title: 'Websites & Digital Presence',
    shortTitle: 'Websites',
    summary:
      'Editorial, brand-focused and commercial websites crafted to represent businesses clearly and convert visitors across desktop and mobile.',
    services: [
      {
        number: '01',
        id: 'business-websites',
        title: 'Business Websites',
        shortDescription:
          'Custom responsive company websites built to present services, build trust and capture client enquiries.',
        detailedDescription:
          'Thoughtfully structured websites tailored for local businesses, showrooms, service providers and growing companies. Designed to present offerings clearly, communicate business credibility and give visitors straightforward paths to contact or visit.',
        deliverables: [
          'Responsive multi-section layout across desktop, tablet and mobile',
          'Product, collection or service overview pages',
          'Business location, hours and direct contact integration',
          'Accessible semantic markup and clean metadata setup',
        ],
        technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Cloudflare Workers'],
        examples: [
          {
            name: 'Pooja Furniture',
            label: 'Website Prototype',
            url: 'https://pooja-furniture.prathmeshbuids.workers.dev/',
          },
        ],
      },
      {
        number: '02',
        id: 'restaurant-hotel-websites',
        title: 'Restaurant & Hotel Websites',
        shortDescription:
          'Atmospheric digital storefronts for cafes, restaurants and hospitality brands showcasing menu, ambience and location.',
        detailedDescription:
          'Inviting hospitality websites designed around photography, menu presentation, venue ambience and clear visitor details. Helps patrons browse dishes, discover the space and find directions effortlessly from mobile devices.',
        deliverables: [
          'Brand introduction and venue ambience gallery',
          'Categorized menu showcase readable on mobile screens',
          'Opening hours, location details and contact links',
          'Mobile-friendly responsive layout',
        ],
        technologies: ['React', 'Tailwind CSS', 'Lucide Icons', 'Cloudflare Workers'],
        examples: [
          {
            name: 'Club O7 Cafe',
            label: 'Website Prototype',
            url: 'https://club-o7-cafe.prathmeshbuids.workers.dev/',
          },
          {
            name: 'Cafe Brewtopia',
            label: 'Website Prototype',
            url: 'https://cafe-brewtopia-sta.prathmeshbuids.workers.dev/',
          },
        ],
      },
      {
        number: '03',
        id: 'portfolio-websites',
        title: 'Portfolio Websites',
        shortDescription:
          'Editorial personal websites for developers, designers, founders and consultants to present work with clarity.',
        detailedDescription:
          'Custom portfolio websites built around strong typography, structured case studies and intentional pacing rather than generic templates. Organizes projects, background and contact channels into a cohesive personal publication.',
        deliverables: [
          'Custom editorial typography and visual hierarchy',
          'Project showcase and case study structure',
          'Curriculum vitae and capabilities overview',
          'Clean navigation and responsive reading experience',
        ],
        technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
      },
      {
        number: '04',
        id: 'animated-websites',
        title: 'Animated Websites',
        shortDescription:
          'Scroll-driven and interactive websites using measured motion to support storytelling and usability.',
        detailedDescription:
          'Web experiences enhanced with restrained scroll choreography, hover transitions and SVG motion using GSAP and Motion for React. Every animation is tuned for responsiveness and honours reduced-motion user preferences.',
        deliverables: [
          'Scroll-triggered section and typography reveals',
          'Interactive transitions and hover states',
          'Consistent frame pacing across modern browsers',
          'Support for prefers-reduced-motion accessibility settings',
        ],
        technologies: ['GSAP', 'ScrollTrigger', 'Framer Motion', 'React', 'SVG'],
      },
    ],
  },
  {
    number: '02',
    id: 'web-mobile-applications',
    title: 'Web & Mobile Applications',
    shortTitle: 'Applications',
    summary:
      'Interactive software, installable web apps, mobile builds and digital storefronts engineered around practical user flows.',
    services: [
      {
        number: '05',
        id: 'web-applications',
        title: 'Web Applications',
        shortDescription:
          'Interactive full-stack web software with user accounts, dashboards, state management and structured backends.',
        detailedDescription:
          'Custom web applications tailored to specific workflows—combining clean frontend interfaces with authentication, database persistence and REST API integration when projects require dynamic user or admin functionality.',
        deliverables: [
          'Interactive frontend views and multi-step user workflows',
          'User authentication and role-aware access where needed',
          'Database schema design and API endpoints',
          'Clean code architecture built for ongoing iteration',
        ],
        technologies: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Supabase'],
        examples: [
          {
            name: 'Salon PWA',
            label: 'Live Web Application',
            url: 'https://salon-app-orpin-eight.vercel.app/',
          },
        ],
      },
      {
        number: '06',
        id: 'android-applications',
        title: 'Android Applications',
        shortDescription:
          'Mobile-first Android experiences and installable Progressive Web Apps built for everyday smartphone use.',
        detailedDescription:
          'Mobile software tailored for Android users—spanning mobile-first Progressive Web Apps that can be added to device home screens as well as Android-focused application builds with responsive touch navigation.',
        deliverables: [
          'Touch-friendly mobile UI and thumb-zone navigation',
          'Home-screen installable PWA support where applicable',
          'Local state and asset caching for smoother repeat visits',
          'Responsive layout tested across common mobile screen sizes',
        ],
        technologies: ['React', 'Next.js', 'TypeScript', 'Progressive Web App (PWA)'],
        examples: [
          {
            name: 'Salon PWA',
            label: 'Live Mobile PWA',
            url: 'https://salon-app-orpin-eight.vercel.app/',
          },
        ],
      },
      {
        number: '07',
        id: 'custom-business-applications',
        title: 'Custom Business Applications',
        shortDescription:
          'Tailored internal tools, client portals and operational software built around your team’s daily processes.',
        detailedDescription:
          'Dedicated internal applications built to replace scattered manual spreadsheets and repetitive coordination. Scoped directly around how your business handles records, requests, scheduling or reporting.',
        deliverables: [
          'Custom admin panels and operational views',
          'Structured data entry, filtering and export tools',
          'Integration with existing email or messaging tools',
          'Documentation and clean project handover',
        ],
        technologies: ['Next.js', 'TypeScript', 'React', 'REST APIs', 'SQL'],
      },
      {
        number: '08',
        id: 'ecommerce-websites',
        title: 'E-commerce Websites',
        shortDescription:
          'Digital storefronts and catalog websites showcasing product ranges, categories and customer purchasing or inquiry flows.',
        detailedDescription:
          'Structured online storefronts designed to organize product collections clearly, guide buyers across categories and support cart, checkout or direct showroom enquiry workflows based on business needs.',
        deliverables: [
          'Clean category browsing and product presentation pages',
          'Shopping cart, inquiry or payment gateway integration',
          'Mobile-first product galleries and clear calls to action',
          'Easy-to-update product catalog structure',
        ],
        technologies: ['React', 'Tailwind CSS', 'Next.js', 'Cloudflare Workers'],
        examples: [
          {
            name: 'Alishan Furniture',
            label: 'Storefront Website Prototype',
            url: 'https://alishan-furniture.prathmeshbuids.workers.dev/',
          },
        ],
      },
    ],
  },
  {
    number: '03',
    id: 'real-estate-property-portals',
    title: 'Real Estate & Property Portals',
    shortTitle: 'Real Estate',
    summary:
      'Focused web presences for builders, property listings and visual architectural showcases built for clarity on desktop and mobile.',
    services: [
      {
        number: '09',
        id: 'real-estate-developer-websites',
        title: 'Real Estate Developer Websites',
        shortDescription:
          'Dedicated websites for builders and developers showcasing residential or commercial projects, specifications and site-visit enquiries.',
        detailedDescription:
          'Clean digital flagships tailored for real estate developers to present upcoming and completed developments, floor configurations, project amenities, location context and direct buyer enquiry channels.',
        deliverables: [
          'Project overview and development highlight sections',
          'Unit configurations, floor plans and brochure downloads',
          'Location advantages and map integration',
          'Site-visit request and buyer enquiry options',
        ],
        technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
      },
      {
        number: '10',
        id: 'property-listing-websites',
        title: 'Property Listing Websites',
        shortDescription:
          'Organized property directories with category filtering, unit detail views and direct agent contact options.',
        detailedDescription:
          'Structured listing portals that help prospective buyers and tenants filter available properties by configuration, budget range or locality, inspect property photos and reach out quickly.',
        deliverables: [
          'Property filtering by type, configuration and location',
          'Detailed property pages with specifications and galleries',
          'Direct WhatsApp, phone and email inquiry actions',
          'Responsive mobile browsing for buyers on the move',
        ],
        technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
      },
      {
        number: '11',
        id: 'project-showcase-galleries',
        title: 'Project Showcase & Galleries',
        shortDescription:
          'Visual presentation websites focused on showcasing architectural spaces, showrooms and curated work cleanly.',
        detailedDescription:
          'Image-led web showcases designed for interior studios, furniture showrooms, builders and creative businesses that rely on clean visual presentation and distraction-free photo browsing.',
        deliverables: [
          'Curated responsive photo and collection grids',
          'Clean category tabs and project detail views',
          'Optimized image delivery for faster loading',
          'Direct enquiry links paired with featured work',
        ],
        technologies: ['React', 'Tailwind CSS', 'Next.js', 'Cloudflare Workers'],
      },
    ],
  },
  {
    number: '04',
    id: 'business-automation-growth-tools',
    title: 'Business Automation & Growth Tools',
    shortTitle: 'Automation & Growth',
    summary:
      'Practical digital utilities—from QR digital menus and appointment booking flows to enquiry pipelines and local search setup.',
    services: [
      {
        number: '12',
        id: 'digital-menu-cards',
        title: 'Digital Menu Cards',
        shortDescription:
          'Mobile-first online menu showcases accessible directly via QR codes or web links with clean category organization.',
        detailedDescription:
          'Easy-to-read digital menus built for cafes, food outlets and restaurants so guests can scan and browse categorized items, descriptions and specials comfortably on their own phones.',
        deliverables: [
          'Clean category-based item and beverage listing',
          'Mobile-first typography for effortless reading',
          'QR-ready live URL with quick loading',
          'Venue hours, address and contact integration',
        ],
        technologies: ['React', 'Tailwind CSS', 'Lucide Icons', 'Cloudflare Workers'],
        examples: [
          {
            name: 'Club O7 Cafe',
            label: 'Website Prototype (Menu)',
            url: 'https://club-o7-cafe.prathmeshbuids.workers.dev/',
          },
          {
            name: 'Cafe Brewtopia',
            label: 'Website Prototype (Menu)',
            url: 'https://cafe-brewtopia-sta.prathmeshbuids.workers.dev/',
          },
        ],
      },
      {
        number: '13',
        id: 'appointment-scheduling',
        title: 'Appointment Scheduling',
        shortDescription:
          'Structured online booking flows enabling clients to select services, time slots or specialists without manual calls.',
        detailedDescription:
          'Self-service booking interfaces tailored for salons, studios, clinics and consultation-led businesses so customers can pick services, choose preferred times and submit bookings cleanly.',
        deliverables: [
          'Service and specialist selection interface',
          'Date and time slot selection workflow',
          'Clear booking summary and confirmation feedback',
          'Mobile-first flow tailored for quick completion',
        ],
        technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
        examples: [
          {
            name: 'Salon PWA',
            label: 'Live Booking PWA',
            url: 'https://salon-app-orpin-eight.vercel.app/',
          },
        ],
      },
      {
        number: '14',
        id: 'lead-generation-enquiry-forms',
        title: 'Lead Generation & Enquiry Forms',
        shortDescription:
          'Focused enquiry forms and WhatsApp or email intake flows designed to turn website visitors into actionable leads.',
        detailedDescription:
          'Clear, frictionless contact and enquiry flows with clean validation and direct routing to email or WhatsApp—helping businesses capture structured customer requests instead of missing messages.',
        deliverables: [
          'Validated enquiry forms tailored to required fields',
          'Direct WhatsApp and email handoff links',
          'Clear confirmation states for users',
          'Responsive layout placed naturally within user journeys',
        ],
        technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
        examples: [
          {
            name: 'Pooja Furniture',
            label: 'Website Prototype (Enquiry)',
            url: 'https://pooja-furniture.prathmeshbuids.workers.dev/',
          },
        ],
      },
      {
        number: '15',
        id: 'seo-google-business-profile-setup',
        title: 'SEO & Google Business Profile Setup',
        shortDescription:
          'Foundational on-page search structure, clean metadata and Google Business Profile setup for local discoverability.',
        detailedDescription:
          'Practical search setup focused on getting technical fundamentals right: clean semantic headings, page titles and meta descriptions, sitemap configuration and an accurate Google Business Profile listing.',
        deliverables: [
          'Page titles, meta descriptions and Open Graph setup',
          'Semantic heading hierarchy and crawlable structure',
          'Sitemap and basic search indexing configuration',
          'Google Business Profile setup with accurate details',
        ],
        technologies: ['Semantic HTML', 'Next.js Metadata', 'Open Graph', 'Google Business Profile'],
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
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<string>(editorialServiceGroups[0].id);
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(
    editorialServiceGroups[0].services[0].id
  );

  // Word split helper for "What I Build."
  const headlineWords = ['What', 'I', 'Build.'];

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // A. Heading word-by-word reveal
      const words = el.querySelectorAll('.svc-word');
      if (words.length) {
        gsap.set(words, { yPercent: 105, opacity: 0 });
        gsap.to(words, {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'expo.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: el.querySelector('.svc-hero'),
            start: 'top 86%',
            toggleActions: 'play none none none',
          },
        });
      }

      // B. Staggered reveal for each category block's rows
      el.querySelectorAll('.svc-category-block').forEach((block) => {
        const rows = block.querySelectorAll('.svc-row');
        if (!rows.length) return;
        gsap.set(rows, { y: 18, opacity: 0 });
        gsap.to(rows, {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.06,
          scrollTrigger: {
            trigger: block,
            start: 'top 86%',
            toggleActions: 'play none none none',
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  // D. Highlight active category based on scroll position
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const sections = Array.from(el.querySelectorAll<HTMLElement>('[data-svc-category]'));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the topmost intersecting category section
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          const catId = visible[0].target.getAttribute('data-svc-category');
          if (catId) setActiveCategory(catId);
        }
      },
      {
        rootMargin: '-18% 0px -62% 0px',
        threshold: 0,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    const target = rootRef.current?.querySelector<HTMLElement>(
      `[data-svc-category="${categoryId}"]`
    );
    if (!target) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const top = target.getBoundingClientRect().top + window.scrollY - 88;
    if (prefersReducedMotion) {
      window.scrollTo(0, top);
      return;
    }

    const pluginsMap = gsap.plugins as unknown as Record<string, unknown> | undefined;
    const hasScrollToPlugin = Boolean(pluginsMap?.scrollTo);
    if (hasScrollToPlugin) {
      gsap.to(window, {
        scrollTo: { y: top, autoKill: true },
        duration: 0.9,
        ease: 'power3.inOut',
      });
    } else {
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const toggleService = (serviceId: string) => {
    setExpandedServiceId((prev) => (prev === serviceId ? null : serviceId));
  };

  const handleContactClick = (e: React.MouseEvent) => {
    if (onContact) {
      e.preventDefault();
      onContact();
    }
  };

  return (
    <div
      ref={rootRef}
      id="services"
      className={`w-full max-w-[1520px] mx-auto ${
        isStandalone ? 'py-16 sm:py-24 px-6 sm:px-10 lg:px-14' : ''
      }`}
    >
      {/* Editorial Section Header */}
      <header className="svc-hero pb-12 sm:pb-16 lg:pb-20 border-b border-[#242426]/16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-8">
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] font-sans font-medium text-[#242426]/65">
            2026 — SERVICES &amp; CAPABILITIES
          </span>
          <span className="font-handwritten text-[#7D84EF] text-xl sm:text-2xl font-medium">
            editorial service index
          </span>
        </div>

        <h2
          className="font-serif text-[clamp(52px,9.2vw,148px)] leading-[0.92] tracking-[-0.02em] text-[#242426] font-normal"
          aria-label="What I Build."
        >
          {headlineWords.map((word) => (
            <span
              key={word}
              className="inline-block overflow-hidden align-bottom mr-[0.24em] last:mr-0 pb-[0.06em]"
            >
              <span className="svc-word inline-block">{word}</span>
            </span>
          ))}
        </h2>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <p className="lg:col-span-7 text-base sm:text-xl font-sans font-light text-[#242426]/78 leading-relaxed max-w-2xl">
            Digital experiences, intelligent software and custom business solutions engineered to
            solve real-world problems.
          </p>
          <div className="lg:col-span-5 lg:text-right text-xs font-sans tracking-[0.12em] uppercase text-[#242426]/55">
            15 Capabilities · 04 Disciplines · Click any row to inspect
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Compact Horizontal Category Navigation (non-sticky so it never obstructs content) */}
      <nav
        aria-label="Service Categories Mobile Navigation"
        className="lg:hidden py-5 border-b border-[#242426]/16 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex items-center gap-6 min-w-max pr-4">
          {editorialServiceGroups.map((group) => {
            const isActive = activeCategory === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => handleCategoryClick(group.id)}
                className={`group flex items-baseline gap-2 pb-1.5 border-b-2 transition-colors whitespace-nowrap text-left ${
                  isActive
                    ? 'border-[#7D84EF] text-[#242426]'
                    : 'border-transparent text-[#242426]/55 hover:text-[#242426]'
                }`}
              >
                <span className="text-[11px] font-sans tracking-wider text-[#7D84EF]">
                  {group.number}
                </span>
                <span className="text-sm font-sans font-medium">{group.shortTitle}</span>
                <span className="text-[11px] font-sans opacity-60">
                  ({group.services.length})
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Two-Column Editorial Service Explorer */}
      <div className="pt-10 sm:pt-14 lg:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Desktop Sticky Vertical Category Sidebar */}
        <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24 self-start">
          <div className="pr-6">
            <span className="block text-[11px] uppercase tracking-[0.2em] font-sans font-medium text-[#242426]/55 mb-6">
              Categories
            </span>

            <nav aria-label="Service Categories" className="space-y-1 border-l border-[#242426]/15">
              {editorialServiceGroups.map((group) => {
                const isActive = activeCategory === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => handleCategoryClick(group.id)}
                    className={`w-full text-left pl-5 py-3.5 relative transition-all duration-200 group flex items-start justify-between gap-4 ${
                      isActive
                        ? 'text-[#242426]'
                        : 'text-[#242426]/55 hover:text-[#242426]'
                    }`}
                  >
                    {/* Active Left Indicator Bar */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-[-1px] top-2 bottom-2 w-[2px] transition-all duration-300 ${
                        isActive ? 'bg-[#7D84EF] opacity-100' : 'bg-transparent opacity-0'
                      }`}
                    />

                    <div className="flex items-baseline gap-3">
                      <span
                        className={`text-xs font-sans tracking-wider transition-colors ${
                          isActive ? 'text-[#7D84EF] font-semibold' : 'text-[#242426]/45'
                        }`}
                      >
                        {group.number}
                      </span>
                      <span
                        className={`font-serif text-xl xl:text-[22px] leading-snug transition-transform duration-200 ${
                          isActive ? 'translate-x-1 font-normal' : 'group-hover:translate-x-1'
                        }`}
                      >
                        {group.title}
                      </span>
                    </div>

                    <span className="text-[11px] font-sans tracking-wider text-[#242426]/50 pt-1 shrink-0">
                      {String(group.services.length).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-10 pt-6 border-t border-[#242426]/12">
              <p className="font-handwritten text-[#7D84EF] text-xl leading-snug">
                scope &amp; milestones are always agreed in writing before development begins
              </p>
            </div>
          </div>
        </aside>

        {/* Editorial Expandable Service Rows */}
        <div className="lg:col-span-8 space-y-16 sm:space-y-20">
          {editorialServiceGroups.map((group) => (
            <section
              key={group.id}
              data-svc-category={group.id}
              aria-labelledby={`cat-heading-${group.id}`}
              className="svc-category-block scroll-mt-24"
            >
              {/* Category Header */}
              <div className="pb-5 border-b border-[#242426]">
                <div className="flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-sans tracking-[0.16em] text-[#7D84EF] font-semibold">
                      {group.number}
                    </span>
                    <h3
                      id={`cat-heading-${group.id}`}
                      className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal tracking-tight"
                    >
                      {group.title}
                    </h3>
                  </div>
                  <span className="text-xs font-sans text-[#242426]/55 shrink-0">
                    {group.services.length} services
                  </span>
                </div>
                <p className="mt-2.5 text-sm font-sans font-light text-[#242426]/70 max-w-2xl leading-relaxed">
                  {group.summary}
                </p>
              </div>

              {/* Service Rows */}
              <div>
                {group.services.map((service) => {
                  const isOpen = expandedServiceId === service.id;
                  const panelId = `service-panel-${service.id}`;

                  return (
                    <div
                      key={service.id}
                      className="svc-row border-b border-[#242426]/16 transition-colors duration-200"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleService(service.id)}
                        className="w-full py-6 sm:py-7 text-left group flex items-start sm:items-center justify-between gap-5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7D84EF]"
                      >
                        <div className="flex items-baseline gap-4 sm:gap-7 min-w-0 flex-1">
                          <span className="text-xs font-sans tracking-[0.12em] text-[#242426]/45 group-hover:text-[#7D84EF] transition-colors shrink-0 pt-1">
                            {service.number}
                          </span>

                          <div className="min-w-0 flex-1">
                            <h4
                              className={`font-serif text-[clamp(24px,3vw,36px)] leading-[1.1] tracking-tight font-normal transition-all duration-200 ${
                                isOpen
                                  ? 'text-[#7D84EF]'
                                  : 'text-[#242426] group-hover:text-[#7D84EF] group-hover:translate-x-1'
                              }`}
                            >
                              {service.title}
                            </h4>
                            <p className="mt-2 text-sm font-sans font-light text-[#242426]/70 leading-relaxed max-w-2xl">
                              {service.shortDescription}
                            </p>
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className={`mt-1 sm:mt-0 shrink-0 w-9 h-9 flex items-center justify-center transition-transform duration-300 ${
                            isOpen
                              ? 'rotate-[-135deg] text-[#7D84EF]'
                              : 'rotate-0 text-[#242426]/65 group-hover:text-[#7D84EF] group-hover:translate-x-0.5 group-hover:translate-y-0.5'
                          }`}
                        >
                          <ArrowDownRight size={20} strokeWidth={1.5} />
                        </span>
                      </button>

                      {/* Smooth Accordion Body */}
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="pl-0 sm:pl-11 pb-8 pt-2 space-y-6">
                              {/* Detailed Description */}
                              <p className="text-sm sm:text-base font-sans font-light text-[#242426]/85 leading-relaxed max-w-2xl">
                                {service.detailedDescription}
                              </p>

                              {/* Deliverables & Verified Technologies */}
                              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-2">
                                <div className="md:col-span-7">
                                  <span className="block text-[11px] uppercase tracking-[0.18em] font-sans font-semibold text-[#242426]/60 mb-3">
                                    Key Deliverables
                                  </span>
                                  <ul className="space-y-2">
                                    {service.deliverables.map((item) => (
                                      <li
                                        key={item}
                                        className="text-xs sm:text-sm font-sans text-[#242426]/80 leading-relaxed flex items-baseline gap-2.5"
                                      >
                                        <span className="text-[#7D84EF] text-xs">—</span>
                                        <span>{item}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="md:col-span-5">
                                  <span className="block text-[11px] uppercase tracking-[0.18em] font-sans font-semibold text-[#242426]/60 mb-3">
                                    Technologies Involved
                                  </span>
                                  <p className="text-xs sm:text-sm font-sans text-[#242426]/80 leading-relaxed">
                                    {service.technologies.join(' · ')}
                                  </p>
                                </div>
                              </div>

                              {/* Footer Row: Verified Project Links + Discuss CTA */}
                              <div className="pt-5 border-t border-[#242426]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-sans">
                                  {service.examples && service.examples.length > 0 ? (
                                    <>
                                      <span className="text-[11px] uppercase tracking-[0.16em] text-[#242426]/50">
                                        Reference:
                                      </span>
                                      {service.examples.map((ex) => (
                                        <a
                                          key={ex.url + ex.name}
                                          href={ex.url}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-1.5 text-[#242426] hover:text-[#7D84EF] underline decoration-[#242426]/25 underline-offset-4 transition-colors"
                                        >
                                          <span>
                                            {ex.name} ({ex.label})
                                          </span>
                                          <ArrowUpRight size={13} />
                                        </a>
                                      ))}
                                    </>
                                  ) : (
                                    <span className="text-xs text-[#242426]/55">
                                      Scoped custom to your project requirements
                                    </span>
                                  )}
                                </div>

                                {onContact ? (
                                  <button
                                    type="button"
                                    onClick={handleContactClick}
                                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-sans font-semibold text-[#7D84EF] hover:text-[#242426] transition-colors self-start sm:self-auto"
                                  >
                                    <span>Discuss Your Project</span>
                                    <ArrowUpRight size={14} />
                                  </button>
                                ) : (
                                  <Link
                                    href="/contact"
                                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-sans font-semibold text-[#7D84EF] hover:text-[#242426] transition-colors self-start sm:self-auto"
                                  >
                                    <span>Discuss Your Project</span>
                                    <ArrowUpRight size={14} />
                                  </Link>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* Editorial Bottom CTA (Restrained typography-driven layout without boxes or gradients) */}
      <div className="mt-20 sm:mt-28 pt-12 sm:pt-16 border-t border-[#242426]/20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <span className="font-handwritten text-[#7D84EF] text-2xl block mb-2">
            open for new projects
          </span>
          <h3 className="font-serif text-[clamp(32px,4.5vw,56px)] leading-[1.02] text-[#242426] font-normal tracking-tight">
            Let&apos;s Build Something Great Together!
          </h3>
          <p className="mt-3 text-sm sm:text-base font-sans font-light text-[#242426]/75 leading-relaxed">
            Have a project in mind? Let&apos;s discuss your requirements and build the right digital
            solution.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 shrink-0">
          {onContact ? (
            <button
              type="button"
              onClick={handleContactClick}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#242426] hover:bg-[#7D84EF] text-[#ecebe7] text-xs uppercase tracking-[0.16em] font-sans font-medium transition-colors cursor-pointer"
            >
              <span>Get in Touch</span>
              <ArrowUpRight size={15} />
            </button>
          ) : (
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#242426] hover:bg-[#7D84EF] text-[#ecebe7] text-xs uppercase tracking-[0.16em] font-sans font-medium transition-colors"
            >
              <span>Get in Touch</span>
              <ArrowUpRight size={15} />
            </Link>
          )}

          <a
            href="mailto:prathmeshbhilare52@gmail.com"
            className="text-sm font-sans text-[#242426] hover:text-[#7D84EF] underline decoration-[#242426]/30 underline-offset-4 transition-colors"
          >
            prathmeshbhilare52@gmail.com
          </a>
        </div>
      </div>
    </div>
  );
}
