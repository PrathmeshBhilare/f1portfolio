/**
 * Central Business Information & Compliance Configuration
 * ---------------------------------------------------------------------------
 * Update business contact details, registration fields (if applicable), and
 * service/legal links in this single file so all pages, headers, and footers
 * stay automatically synchronized.
 *
 * IMPORTANT:
 * Do NOT add unverified or fabricated company names, GST numbers, registration
 * numbers, or street addresses. Empty optional placeholder fields below will
 * remain hidden on public pages until filled with verified details.
 */

export interface LegalNavItem {
  label: string;
  shortLabel: string;
  href: string;
  description: string;
}

export interface ServiceOffering {
  title: string;
  summary: string;
  category: 'Web & Commerce' | 'Software & Mobile' | 'Automation & Business Systems';
}

export const businessConfig = {
  // Verified Identity & Brand
  providerName: 'Prathmesh Bhilare',
  brandTagline: 'Independent Freelancer & Software Developer',
  businessType: 'Independent Freelancer / Website & Software Development Service Provider',
  legalStructureNote:
    'Operated as an independent freelance software and web development practice by Prathmesh Bhilare.',

  // Verified Contact Channels (reused from existing portfolio)
  email: 'prathmeshbhilare52@gmail.com',
  phoneDisplay: '+91 9022536817',
  phoneRaw: '919022536817',
  whatsappUrl:
    'https://wa.me/919022536817?text=Hi%20Prathmesh,%20I%20would%20like%20to%20discuss%20a%20project.',

  // Verified Online Presence
  portfolioUrl: 'https://f1portfolio-kappa.vercel.app/',
  instagramHandle: '@prathmesh.py',
  instagramUrl: 'https://www.instagram.com/prathmesh.py/',
  githubUrl: 'https://github.com/PrathmeshBhilare',
  linkedinUrl: 'https://www.linkedin.com/in/prathmesh-bhilare-469b76251',

  // Operating Region & Target Markets
  region: 'Maharashtra, India',
  country: 'India',
  timezone: 'IST (UTC +5:30)',
  targetMarkets: ['India', 'UAE (Dubai)', 'International Markets'],
  supportHours: 'Monday – Saturday, 10:00 AM to 7:00 PM IST',
  responseTime: 'Within 12–24 business hours',
  governingLaw: 'Laws of India (Jurisdiction: Maharashtra, India)',

  // =========================================================================
  // PLACEHOLDER CONFIGURATION (Update when/if applicable)
  // Leave empty ('') if not held so no fabricated information is displayed.
  // =========================================================================
  placeholders: {
    registeredCompanyName: '', // [PLACEHOLDER]: Enter registered company/firm name if incorporated
    gstNumber: '', // [PLACEHOLDER]: Enter GSTIN if GST-registered (e.g., 27XXXXXXXXXX1Z5)
    businessRegistrationNumber: '', // [PLACEHOLDER]: Enter Udyam / MSME / Shop Act registration no. if held
    officeAddress: '', // [PLACEHOLDER]: Enter full street/office address if you wish to publish one
  },

  // Policy Metadata
  policyLastUpdated: 'December 1, 2026',

  // Core Services Offered
  servicesOffered: [
    {
      title: 'Professional Business Website Development',
      summary:
        'Custom, fast, mobile-responsive corporate websites built to establish brand credibility and generate inbound business enquiries.',
      category: 'Web & Commerce',
    },
    {
      title: 'E-commerce Website Development',
      summary:
        'Complete online storefronts with product catalogs, cart and checkout workflows, payment gateway readiness, and order management.',
      category: 'Web & Commerce',
    },
    {
      title: 'Web Application Development',
      summary:
        'Full-stack, database-backed web applications featuring authentication, role-based portals, dashboards, and scalable cloud APIs.',
      category: 'Software & Mobile',
    },
    {
      title: 'Android Application Development',
      summary:
        'Mobile applications and installable Progressive Web Apps (PWAs) designed for smooth performance on Android smartphones and tablets.',
      category: 'Software & Mobile',
    },
    {
      title: 'CRM Software Development',
      summary:
        'Tailored Customer Relationship Management platforms for tracking leads, client communications, follow-ups, and sales pipelines.',
      category: 'Automation & Business Systems',
    },
    {
      title: 'Business Management Software',
      summary:
        'Custom internal tools, booking systems, inventory trackers, and operational dashboards engineered around real company workflows.',
      category: 'Automation & Business Systems',
    },
    {
      title: 'Business Process Automation',
      summary:
        'Automated workflows connecting forms, messaging, spreadsheets, notifications, and third-party APIs to eliminate manual overhead.',
      category: 'Automation & Business Systems',
    },
    {
      title: 'Digital Menu and Business Solutions',
      summary:
        'Interactive QR-based digital menus, appointment scheduling tools, SEO & Google Business setup, and digital client onboarding flows.',
      category: 'Web & Commerce',
    },
  ] as ServiceOffering[],

  // Legal & Compliance Routes (used in Footer "Legal & Policies" and navigation)
  legalPages: [
    {
      label: 'About Us',
      shortLabel: 'About Us',
      href: '/about',
      description: 'Independent software & web development practice overview.',
    },
    {
      label: 'Contact Us',
      shortLabel: 'Contact Us',
      href: '/contact',
      description: 'Direct email, phone/WhatsApp support, and project enquiry form.',
    },
    {
      label: 'Terms & Conditions',
      shortLabel: 'Terms & Conditions',
      href: '/terms',
      description: 'Service scope, payment terms, IP ownership, and governing law.',
    },
    {
      label: 'Privacy Policy',
      shortLabel: 'Privacy Policy',
      href: '/privacy-policy',
      description: 'How customer data, enquiries, and payment privacy are handled.',
    },
    {
      label: 'Refund & Cancellation Policy',
      shortLabel: 'Refund & Cancellation',
      href: '/refund-policy',
      description: 'Fair milestone-based refund and project cancellation terms.',
    },
    {
      label: 'Shipping & Delivery Policy',
      shortLabel: 'Shipping & Delivery',
      href: '/shipping-policy',
      description: 'Digital-only service delivery timelines and confirmation.',
    },
  ] as LegalNavItem[],
} as const;
