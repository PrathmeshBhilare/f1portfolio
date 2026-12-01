import type { Metadata } from 'next';
import Link from 'next/link';
import PolicyPageLayout, { type TocItem } from '@/components/layout/PolicyPageLayout';
import { businessConfig } from '@/config/business';

export const metadata: Metadata = {
  title: `Shipping & Delivery Policy | ${businessConfig.providerName}`,
  description:
    'Shipping & Delivery Policy for Prathmesh Bhilare. All website, web application, Android app, CRM, and automation services are delivered 100% digitally with zero physical shipping.',
};

const tocItems: TocItem[] = [
  { id: 'digital-only', number: '01', title: '100% Digital Service Delivery' },
  { id: 'no-physical-shipping', number: '02', title: 'No Physical Products or Shipping Charges' },
  { id: 'delivery-methods', number: '03', title: 'How Websites & Software Are Delivered' },
  { id: 'timelines', number: '04', title: 'Project Delivery Timelines' },
  { id: 'client-dependencies', number: '05', title: 'Delays Due to Missing Client Info or Approvals' },
  { id: 'confirmation', number: '06', title: 'Delivery Confirmation & Handover' },
  { id: 'international', number: '07', title: 'International Digital Delivery' },
  { id: 'delivery-support', number: '08', title: 'Delivery Support Contact' },
];

export default function ShippingPolicyPage() {
  return (
    <PolicyPageLayout
      eyebrow="Legal & Compliance"
      title="Shipping & Delivery Policy"
      handwrittenNote="~ 100% digital delivery, zero physical parcels"
      subtitle={`${businessConfig.providerName} provides custom website, software, mobile app, and automation services delivered exclusively online. No physical products are shipped.`}
      tocItems={tocItems}
      currentPath="/shipping-policy"
    >
      {/* 01. Digital Service Delivery */}
      <section id="digital-only" className="scroll-mt-28 space-y-3">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          1. All Services Are Delivered Digitally
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          {businessConfig.providerName} operates strictly as a{' '}
          <strong className="font-medium text-[#242426]">digital services business</strong> offering
          professional business websites, e-commerce platforms, web applications, Android
          applications, CRM software, business management systems, workflow automation, and digital
          menu solutions. All deliverables are produced and delivered electronically.
        </p>
      </section>

      {/* 02. No Physical Shipping */}
      <section id="no-physical-shipping" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          2. No Physical Products, Courier Shipping, or Shipping Charges
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Because we do not sell or distribute physical goods, hardware, printed manuals, or boxed
          media:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          <li>
            <strong className="font-medium text-[#242426]">No physical shipping is involved</strong>{' '}
            for any domestic or international engagement.
          </li>
          <li>
            <strong className="font-medium text-[#242426]">No physical shipping charges apply</strong>{' '}
            to any quotation, invoice, or payment transaction.
          </li>
          <li>No physical courier tracking numbers or postal dispatches are generated.</li>
        </ul>
      </section>

      {/* 03. How Websites & Software Are Delivered */}
      <section id="delivery-methods" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          3. How Websites and Software Are Delivered
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Depending on the nature of your commissioned project, final and milestone deliverables
          are delivered through one or more of the following online channels:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          <li>
            <strong className="font-medium text-[#242426]">Live Staging &amp; Production URLs:</strong>{' '}
            Websites, e-commerce stores, and web applications deployed directly to your custom
            domain, cloud hosting environment (e.g., Vercel, Cloudflare, VPS), or staging preview
            links.
          </li>
          <li>
            <strong className="font-medium text-[#242426]">Source Code Repositories &amp; Archives:</strong>{' '}
            Repository access (e.g., GitHub) or encrypted digital archive download links containing
            project code and documentation.
          </li>
          <li>
            <strong className="font-medium text-[#242426]">Android Application Packages:</strong>{' '}
            Signed APK / AAB application builds or Progressive Web App (PWA) deployment links ready
            for testing and Google Play distribution.
          </li>
          <li>
            <strong className="font-medium text-[#242426]">Administrative Access &amp; Credentials:</strong>{' '}
            Secure handover of CRM admin dashboards, CMS logins, digital menu QR assets, and
            workflow documentation.
          </li>
        </ul>
      </section>

      {/* 04. Project Delivery Timelines */}
      <section id="timelines" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          4. Project Delivery Timelines
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Every project timeline depends on the agreed scope, feature complexity, third-party
          integrations, and number of revision rounds defined in your written project proposal:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          <li>
            Standard digital menu solutions, landing pages, and business websites typically have
            estimated delivery windows of 1 to 3 weeks after onboarding and content receipt.
          </li>
          <li>
            Multi-page e-commerce storefronts, web applications, Android apps, and custom CRM or
            automation platforms typically span 3 to 8+ weeks depending on milestone scope.
          </li>
          <li>
            Exact milestone target dates are always confirmed in writing before development starts.
          </li>
        </ul>
      </section>

      {/* 05. Delays Caused by Missing Client Information or Approvals */}
      <section id="client-dependencies" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          5. Delays Caused by Missing Client Information or Approvals
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Estimated delivery timelines begin only after the initial advance payment is confirmed
          AND all prerequisite client materials—such as brand logos, copywriting, product catalogs,
          API credentials, or domain/hosting access—have been provided. Time spent awaiting Client
          content, third-party account verification, or milestone review sign-off pauses the
          delivery clock and extends the final target delivery date accordingly.
        </p>
      </section>

      {/* 06. Delivery Confirmation & Handover */}
      <section id="confirmation" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          6. Delivery Confirmation and Communication
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Upon completion of each milestone and upon final deployment, formal delivery confirmation
          is sent to the Client via email ({businessConfig.email}) or other agreed written
          communication channels (such as WhatsApp). Delivery notices include live deployment
          links, build/repository references, and setup or walkthrough instructions so the Client
          can verify and accept the digital deliverables.
        </p>
      </section>

      {/* 07. International Digital Delivery */}
      <section id="international" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          7. International Digital Delivery
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Because all services are delivered online, clients located in the{' '}
          <strong className="font-medium text-[#242426]">UAE (Dubai)</strong>, across{' '}
          <strong className="font-medium text-[#242426]">India</strong>, and in other international
          markets receive identical instant digital deployment without customs clearance, regional
          courier delays, or cross-border freight fees.
        </p>
      </section>

      {/* 08. Delivery Support Contact */}
      <section id="delivery-support" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          8. Delivery Support Contact
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          If you have not received an expected staging link, digital deliverable, or handover email
          within your scheduled milestone window, please contact us directly:
        </p>
        <div className="p-5 bg-[#FAF8F5] border border-[#DCDAD4] rounded-lg text-sm font-sans space-y-1.5 text-[#242426]">
          <p>
            <strong>Service Provider:</strong> {businessConfig.providerName}
          </p>
          <p>
            <strong>Email:</strong>{' '}
            <a href={`mailto:${businessConfig.email}`} className="text-[#7D84EF] underline">
              {businessConfig.email}
            </a>
          </p>
          <p>
            <strong>Phone / WhatsApp:</strong>{' '}
            <a href={`tel:+${businessConfig.phoneRaw}`} className="text-[#7D84EF] underline">
              {businessConfig.phoneDisplay}
            </a>
          </p>
          <p>
            <strong>Support Hours:</strong> {businessConfig.supportHours}
          </p>
          <p>
            <strong>See also:</strong>{' '}
            <Link href="/refund-policy" className="text-[#7D84EF] underline">
              Refund &amp; Cancellation Policy
            </Link>{' '}
            ·{' '}
            <Link href="/terms" className="text-[#7D84EF] underline">
              Terms &amp; Conditions
            </Link>
          </p>
        </div>
      </section>
    </PolicyPageLayout>
  );
}
