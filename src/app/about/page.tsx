import type { Metadata } from 'next';
import Link from 'next/link';
import {
  CheckCircle2,
  Globe,
  Code2,
  Workflow,
  Smartphone,
  ArrowUpRight,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import PolicyPageLayout from '@/components/layout/PolicyPageLayout';
import { businessConfig } from '@/config/business';

export const metadata: Metadata = {
  title: `About Us | ${businessConfig.providerName} — Website & Software Development`,
  description:
    'Learn about Prathmesh Bhilare, an independent website and software development service provider delivering custom websites, e-commerce stores, web & Android apps, CRM systems, and automation solutions for businesses in India, UAE (Dubai), and worldwide.',
};

export default function AboutPage() {
  const capabilities = [
    {
      icon: Globe,
      title: 'Websites & Digital Presence',
      description:
        'Establishing credible, high-conversion online flagships for companies, restaurants, real estate brands, and growing businesses—built with clean architecture, mobile responsiveness, and search readiness.',
    },
    {
      icon: Code2,
      title: 'Custom Web & Android Software',
      description:
        'Engineering full-stack web applications, Android mobile apps, e-commerce stores, and installable Progressive Web Apps (PWAs) designed for speed, reliability, and intuitive user workflows.',
    },
    {
      icon: Workflow,
      title: 'CRM, Management Systems & Automation',
      description:
        'Replacing fragmented spreadsheets with tailored CRM portals, booking engines, internal business management software, and automated lead or operational pipelines.',
    },
    {
      icon: Smartphone,
      title: 'Digital Menu & Local Growth Tools',
      description:
        'Delivering QR-based interactive digital menus, online enquiry funnels, appointment scheduling workflows, and Google Business Profile & technical SEO setup.',
    },
  ];

  return (
    <PolicyPageLayout
      eyebrow="About Us"
      title="Independent Engineering for Modern Businesses."
      handwrittenNote="~ built with clarity, speed & accountability"
      subtitle={`${businessConfig.providerName} is an independent website and software development practice dedicated to helping founders, startups, and established businesses build reliable digital products and establish a strong online presence.`}
      currentPath="/about"
    >
      {/* Introduction & Business Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-7 bg-white border border-[#DCDAD4] rounded-xl p-6 sm:p-10 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-[#DCDAD4]">
            <span className="font-handwritten text-[#7D84EF] text-2xl">01</span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
              Who We Are &amp; What We Do
            </h2>
          </div>

          <div className="space-y-4 text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
            <p>
              Led by <strong className="font-medium text-[#242426]">{businessConfig.providerName}</strong>,
              this practice operates as an <strong className="font-medium text-[#242426]">{businessConfig.businessType}</strong> based in{' '}
              {businessConfig.region}. We partner directly with business owners, founders, and teams to design,
              develop, and deploy custom digital solutions tailored to their commercial goals.
            </p>
            <p>
              Whether a business is launching its first professional website, moving restaurant menus online via QR code,
              scaling an e-commerce storefront, or automating internal operations through custom CRM and management software,
              every engagement focuses on practical usability, measurable speed, and dependable long-term maintainability.
            </p>
            <p>
              Instead of routing work through layered agency middlemen, clients work directly with the developer responsible
              for planning, interface implementation, backend architecture, and deployment. This keeps communication transparent,
              iterations fast, and technical decisions clearly documented.
            </p>
          </div>

          <div className="pt-4 border-t border-[#DCDAD4] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
            <div className="p-4 bg-[#FAF8F5] border border-[#DCDAD4] rounded-lg">
              <span className="text-[11px] uppercase tracking-wider text-[#666666] block mb-1">
                Primary Operating Region
              </span>
              <span className="text-sm font-medium text-[#242426] flex items-center gap-1.5">
                <MapPin size={14} className="text-[#7D84EF]" />
                {businessConfig.region}
              </span>
            </div>

            <div className="p-4 bg-[#FAF8F5] border border-[#DCDAD4] rounded-lg">
              <span className="text-[11px] uppercase tracking-wider text-[#666666] block mb-1">
                Markets Supported
              </span>
              <span className="text-sm font-medium text-[#242426]">
                {businessConfig.targetMarkets.join(', ')}
              </span>
            </div>
          </div>
        </div>

        {/* Business Details & Client Support Model */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#DCDAD4] rounded-xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#DCDAD4]">
              <h3 className="font-serif text-xl sm:text-2xl text-[#242426]">
                Practice Profile
              </h3>
              <span className="font-handwritten text-[#7D84EF] text-xl">
                verified info
              </span>
            </div>

            <dl className="space-y-3.5 text-sm font-sans">
              <div className="flex flex-col border-b border-[#DCDAD4]/60 pb-3">
                <dt className="text-[11px] uppercase tracking-wider text-[#666666]">
                  Service Provider
                </dt>
                <dd className="font-medium text-[#242426] mt-0.5">
                  {businessConfig.providerName}
                </dd>
              </div>

              <div className="flex flex-col border-b border-[#DCDAD4]/60 pb-3">
                <dt className="text-[11px] uppercase tracking-wider text-[#666666]">
                  Business Type
                </dt>
                <dd className="text-[#242426] mt-0.5">
                  {businessConfig.businessType}
                </dd>
              </div>

              {businessConfig.placeholders.registeredCompanyName && (
                <div className="flex flex-col border-b border-[#DCDAD4]/60 pb-3">
                  <dt className="text-[11px] uppercase tracking-wider text-[#666666]">
                    Registered Entity Name
                  </dt>
                  <dd className="text-[#242426] mt-0.5">
                    {businessConfig.placeholders.registeredCompanyName}
                  </dd>
                </div>
              )}

              {businessConfig.placeholders.gstNumber && (
                <div className="flex flex-col border-b border-[#DCDAD4]/60 pb-3">
                  <dt className="text-[11px] uppercase tracking-wider text-[#666666]">
                    GSTIN
                  </dt>
                  <dd className="text-[#242426] mt-0.5">
                    {businessConfig.placeholders.gstNumber}
                  </dd>
                </div>
              )}

              <div className="flex flex-col border-b border-[#DCDAD4]/60 pb-3">
                <dt className="text-[11px] uppercase tracking-wider text-[#666666]">
                  Service Delivery Mode
                </dt>
                <dd className="text-[#242426] mt-0.5">
                  100% Digital Delivery (Websites, Cloud Deployments, Software Builds &amp; Repositories)
                </dd>
              </div>

              <div className="flex flex-col">
                <dt className="text-[11px] uppercase tracking-wider text-[#666666]">
                  Contact Email &amp; Phone
                </dt>
                <dd className="text-[#242426] mt-0.5 space-y-1">
                  <a
                    href={`mailto:${businessConfig.email}`}
                    className="block hover:text-[#7D84EF] underline decoration-[#DCDAD4]"
                  >
                    {businessConfig.email}
                  </a>
                  <a
                    href={`tel:+${businessConfig.phoneRaw}`}
                    className="block hover:text-[#7D84EF]"
                  >
                    {businessConfig.phoneDisplay}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="bg-[#242426] text-[#ECEBE7] rounded-xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-[#858BFF]">
              <ShieldCheck size={18} />
              <span className="text-xs uppercase tracking-[0.16em] font-sans font-semibold">
                Domestic &amp; International Support
              </span>
            </div>
            <p className="text-sm font-sans font-light text-[#ECEBE7]/85 leading-relaxed">
              We support clients across <strong>India</strong>, the <strong>UAE (Dubai)</strong>, and
              other international markets through structured remote collaboration, staging review links,
              written scope milestones, and responsive WhatsApp and email communication.
            </p>
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#7D84EF] hover:bg-[#686FEF] text-white text-xs font-sans font-medium transition-colors"
              >
                <span>Discuss Your Requirements</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Capabilities Grid */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-[#DCDAD4]">
          <h2 className="font-serif text-3xl sm:text-4xl text-[#242426] font-normal">
            Core Engineering &amp; Digital Capabilities
          </h2>
          <span className="font-handwritten text-[#7D84EF] text-2xl">
            practical engineering meets clean design
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="bg-white border border-[#DCDAD4] rounded-xl p-6 sm:p-8 flex flex-col gap-3"
              >
                <div className="w-11 h-11 rounded-lg bg-[#7D84EF]/10 text-[#7D84EF] flex items-center justify-center">
                  <Icon size={22} />
                </div>
                <h3 className="font-serif text-2xl text-[#242426] font-normal">
                  {cap.title}
                </h3>
                <p className="text-sm font-sans font-light text-[#666666] leading-relaxed">
                  {cap.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Exhaustive Services List */}
      <div className="bg-white border border-[#DCDAD4] rounded-xl p-6 sm:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#DCDAD4]">
          <div>
            <span className="text-xs uppercase tracking-[0.18em] font-sans font-semibold text-[#7D84EF] block mb-2">
              Service Scope
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
              Services Offered
            </h2>
          </div>
          <Link
            href="/#services"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-sans font-medium text-[#242426] hover:text-[#7D84EF] transition-colors"
          >
            <span>Explore Full Services Catalogue</span>
            <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {businessConfig.servicesOffered.map((service) => (
            <div
              key={service.title}
              className="p-5 bg-[#FAF8F5] border border-[#DCDAD4] rounded-lg space-y-2"
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle2 size={17} className="text-[#7D84EF] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-xl text-[#242426] font-normal">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-sans font-light text-[#666666] leading-relaxed mt-1">
                    {service.summary}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-[#DCDAD4] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm font-sans">
          <p className="text-[#666666]">
            Project scope, milestones, timelines, and payment schedules are clearly documented and agreed upon in writing before development begins.
          </p>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/terms"
              className="px-4 py-2 border border-[#DCDAD4] hover:border-[#7D84EF] rounded-full text-xs font-medium text-[#242426] transition-colors"
            >
              Read Terms &amp; Conditions
            </Link>
            <Link
              href="/contact"
              className="px-4 py-2 bg-[#242426] hover:bg-[#7D84EF] text-white rounded-full text-xs font-medium transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </PolicyPageLayout>
  );
}
