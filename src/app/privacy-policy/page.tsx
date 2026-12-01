import type { Metadata } from 'next';
import Link from 'next/link';
import PolicyPageLayout, { type TocItem } from '@/components/layout/PolicyPageLayout';
import { businessConfig } from '@/config/business';

export const metadata: Metadata = {
  title: `Privacy Policy | ${businessConfig.providerName}`,
  description:
    'Privacy Policy explaining how Prathmesh Bhilare collects, uses, secures, and protects contact enquiries, project data, and payment gateway interactions.',
};

const tocItems: TocItem[] = [
  { id: 'overview', number: '01', title: 'Introduction & Scope' },
  { id: 'info-collected', number: '02', title: 'Personal Information Collected' },
  { id: 'contact-info', number: '03', title: 'Customer Contact Information' },
  { id: 'usage', number: '04', title: 'How Information Is Used' },
  { id: 'contact-form', number: '05', title: 'Contact Form Data Handling' },
  { id: 'payment-gateway', number: '06', title: 'Payment Processing via Third-Party Gateways' },
  { id: 'security', number: '07', title: 'Payment Information Security' },
  { id: 'cookies', number: '08', title: 'Cookies & Analytics' },
  { id: 'sharing', number: '09', title: 'Data Sharing & Third-Party Services' },
  { id: 'retention', number: '10', title: 'Data Retention' },
  { id: 'rights', number: '11', title: 'Customer Rights & Deletion Requests' },
  { id: 'privacy-contact', number: '12', title: 'Privacy-Related Contact Information' },
];

export default function PrivacyPolicyPage() {
  return (
    <PolicyPageLayout
      eyebrow="Legal & Compliance"
      title="Privacy Policy"
      handwrittenNote="~ respectful handling of your business data"
      subtitle={`This Privacy Policy describes how ${businessConfig.providerName} collects, uses, and safeguards personal and business information when you visit ${businessConfig.portfolioUrl} or engage our website and software development services.`}
      tocItems={tocItems}
      currentPath="/privacy-policy"
    >
      {/* 01. Introduction & Scope */}
      <section id="overview" className="scroll-mt-28 space-y-3">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          1. Introduction and Scope
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          {businessConfig.providerName} operates as an independent website and software development
          service provider based in {businessConfig.region}, serving clients in India, UAE (Dubai),
          and internationally. Respecting client confidentiality and collecting only the information
          genuinely needed to scope, deliver, and invoice software services is a core practice
          standard.
        </p>
      </section>

      {/* 02. Personal Information Collected */}
      <section id="info-collected" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          2. Personal Information Collected
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          We only collect personal or business information that you voluntarily provide when you
          inquire about services, request a quotation, or enter into a project engagement. This may
          include:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          <li>Full name and business or brand name.</li>
          <li>Email address and phone / WhatsApp number.</li>
          <li>Project descriptions, technical specifications, and uploaded brand/content files.</li>
          <li>
            Billing details required to generate project invoices (such as billing name, billing
            country, or tax identification numbers where applicable).
          </li>
        </ul>
      </section>

      {/* 03. Customer Contact Information */}
      <section id="contact-info" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          3. Customer Contact Information
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Customer contact details collected via our{' '}
          <Link href="/contact" className="text-[#7D84EF] underline underline-offset-4">
            Contact Us
          </Link>{' '}
          form, direct email ({businessConfig.email}), or WhatsApp ({businessConfig.phoneDisplay})
          are used strictly for business communication, quotation follow-ups, milestone reviews,
          support coordination, and invoicing. We do not purchase marketing lists or send
          unsolicited bulk promotional spam.
        </p>
      </section>

      {/* 04. How Information Is Used */}
      <section id="usage" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          4. How Information Is Used
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Your information is used strictly for the following operational purposes:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          <li>Reviewing project requirements and preparing accurate quotations or proposals.</li>
          <li>Developing, testing, deploying, and maintaining your website or software product.</li>
          <li>Issuing project invoices, payment links, receipts, and delivery confirmations.</li>
          <li>Providing technical support, bug fixes, and handling refund or billing requests.</li>
          <li>Complying with applicable Indian accounting, tax, or legal obligations.</li>
        </ul>
      </section>

      {/* 05. Contact Form Data Handling */}
      <section id="contact-form" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          5. Contact Form Data Handling
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          When you submit our Contact Us form (name, email, phone number, and project message), your
          submission is validated over an encrypted HTTPS connection and routed solely to allow{' '}
          {businessConfig.providerName} to respond to your enquiry. Enquiry details are not exposed
          publicly or shared with unrelated marketers.
        </p>
      </section>

      {/* 06. Payment Processing Through Third-Party Payment Gateways */}
      <section id="payment-gateway" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          6. Payment Processing Through Third-Party Payment Gateways
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Client payments for domestic and international invoices are processed through authorized
          third-party payment gateways (such as Razorpay) or standard banking channels. When you pay
          via a payment link or checkout hosted by Razorpay, you submit your card, UPI, wallet, or
          bank account credentials directly to the payment gateway under their respective terms and
          privacy policy.
        </p>
      </section>

      {/* 07. Payment Information Security */}
      <section id="security" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          7. Payment Information Security
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          {businessConfig.providerName} does not collect, process, or store your full credit/debit
          card numbers, CVV codes, banking passwords, or UPI PINs on this website or local devices.
          We only receive high-level transaction confirmation details (such as payment status,
          transaction reference ID, date, and amount) necessary to verify milestone settlement and
          issue receipts. Website traffic between your browser and our hosted pages uses standard
          HTTPS/TLS encryption provided by our hosting platform.
        </p>
      </section>

      {/* 08. Cookies & Analytics */}
      <section id="cookies" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          8. Cookies and Analytics
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          This portfolio website prioritizes minimal data collection. Essential browser behavior or
          standard hosting infrastructure logs (such as basic HTTP request logs for uptime and
          security monitoring on Vercel) may operate automatically. We do not run invasive
          cross-site advertising trackers or sell browsing behavior to third-party ad networks.
          Where third-party tools or payment gateway checkouts are opened, those providers may use
          cookies required for fraud prevention and payment session integrity.
        </p>
      </section>

      {/* 09. Data Sharing & Third-Party Services */}
      <section id="sharing" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          9. Data Sharing and Third-Party Services
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          We never sell, rent, or trade your personal information. Information is shared strictly on
          a need-to-know basis with:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          <li>
            Authorized payment processors (e.g., Razorpay) strictly to process and verify client
            payments or refunds.
          </li>
          <li>
            Cloud hosting, email communication, and version-control providers strictly required to
            host or deliver your commissioned website or software.
          </li>
          <li>
            Regulatory or legal authorities only when strictly compelled under applicable law.
          </li>
        </ul>
      </section>

      {/* 10. Data Retention */}
      <section id="retention" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          10. Data Retention
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Client enquiry messages, project specifications, and billing records are retained only for
          as long as required to fulfill ongoing client support, manage software deliverables, or
          satisfy financial and tax record-keeping requirements under Indian law. Credentials
          temporarily shared for deployment are removed or handed back upon project completion.
        </p>
      </section>

      {/* 11. Customer Rights & Data Deletion Requests */}
      <section id="rights" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          11. Customer Rights and Data Deletion Requests
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          You have the right to request access to the personal contact information we hold about
          you, request corrections to inaccurate details, or ask for deletion of your contact
          records and enquiry messages (excluding transaction records required to be kept for
          statutory tax or legal compliance). Requests are typically fulfilled within 7 business
          days upon verification of your identity.
        </p>
      </section>

      {/* 12. Privacy-Related Contact Information */}
      <section id="privacy-contact" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          12. Privacy-Related Contact Information
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          To exercise any data access, correction, or deletion right, or to ask questions about this
          Privacy Policy, please contact:
        </p>
        <div className="p-5 bg-[#FAF8F5] border border-[#DCDAD4] rounded-lg text-sm font-sans space-y-1.5 text-[#242426]">
          <p>
            <strong>Attention:</strong> {businessConfig.providerName}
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
        </div>
      </section>
    </PolicyPageLayout>
  );
}
