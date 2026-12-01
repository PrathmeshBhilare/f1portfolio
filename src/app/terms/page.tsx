import type { Metadata } from 'next';
import Link from 'next/link';
import PolicyPageLayout, { type TocItem } from '@/components/layout/PolicyPageLayout';
import { businessConfig } from '@/config/business';

export const metadata: Metadata = {
  title: `Terms & Conditions | ${businessConfig.providerName}`,
  description:
    'Terms and Conditions governing website development, web & Android application development, CRM software, automation, and digital service engagements with Prathmesh Bhilare.',
};

const tocItems: TocItem[] = [
  { id: 'acceptance', number: '01', title: 'Acceptance of Terms' },
  { id: 'scope', number: '02', title: 'Description & Scope of Services' },
  { id: 'responsibilities', number: '03', title: 'Project Requirements & Client Responsibilities' },
  { id: 'pricing', number: '04', title: 'Pricing, Quotations & Payment Terms' },
  { id: 'advance', number: '05', title: 'Advance Payment Requirements' },
  { id: 'milestones', number: '06', title: 'Milestone-Based Payments' },
  { id: 'confirmation', number: '07', title: 'Payment Confirmation' },
  { id: 'timelines', number: '08', title: 'Project Timelines & Delivery' },
  { id: 'revisions', number: '09', title: 'Revisions & Additional Work Charges' },
  { id: 'ip', number: '10', title: 'Intellectual Property & Ownership' },
  { id: 'client-materials', number: '11', title: 'Client-Provided Content & Materials' },
  { id: 'liability', number: '12', title: 'Limitation of Liability' },
  { id: 'termination', number: '13', title: 'Termination & Cancellation' },
  { id: 'governing-law', number: '14', title: 'Dispute Resolution & Governing Law' },
  { id: 'contact', number: '15', title: 'Contact Information' },
];

export default function TermsPage() {
  return (
    <PolicyPageLayout
      eyebrow="Legal & Compliance"
      title="Terms & Conditions"
      handwrittenNote="~ clear mutual expectations before we build"
      subtitle={`These Terms & Conditions govern the use of ${businessConfig.portfolioUrl} and all website, software, mobile application, and digital automation services provided by ${businessConfig.providerName}.`}
      tocItems={tocItems}
      currentPath="/terms"
    >
      {/* 01. Acceptance of Terms */}
      <section id="acceptance" className="scroll-mt-28 space-y-3">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          1. Acceptance of Terms
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          By accessing this website, submitting a project enquiry, approving a written quotation,
          or making an advance or milestone payment toward services offered by{' '}
          <strong className="font-medium text-[#242426]">{businessConfig.providerName}</strong>{' '}
          ({businessConfig.businessType}), you (&ldquo;Client&rdquo;) agree to be bound by these
          Terms &amp; Conditions, along with our{' '}
          <Link href="/privacy-policy" className="text-[#7D84EF] underline underline-offset-4">
            Privacy Policy
          </Link>
          ,{' '}
          <Link href="/refund-policy" className="text-[#7D84EF] underline underline-offset-4">
            Refund &amp; Cancellation Policy
          </Link>
          , and{' '}
          <Link href="/shipping-policy" className="text-[#7D84EF] underline underline-offset-4">
            Shipping &amp; Delivery Policy
          </Link>
          .
        </p>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          If you are entering into an agreement on behalf of a company or organization, you confirm
          that you have the authority to bind that organization to these terms.
        </p>
      </section>

      {/* 02. Description & Scope of Services */}
      <section id="scope" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          2. Description and Scope of Services
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          {businessConfig.providerName} provides custom digital software and web engineering
          services to domestic clients in India as well as international clients in markets such as
          the UAE (Dubai) and globally. Services include:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          {businessConfig.servicesOffered.map((service) => (
            <li key={service.title}>
              <strong className="font-medium text-[#242426]">{service.title}:</strong>{' '}
              {service.summary}
            </li>
          ))}
        </ul>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          The exact deliverables, features, technical stack, and inclusions for any project are
          governed strictly by the written quotation, Statement of Work (SOW), or project proposal
          shared and approved via email or agreed written communication prior to project start.
        </p>
      </section>

      {/* 03. Project Requirements & Client Responsibilities */}
      <section id="responsibilities" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          3. Project Requirements and Client Responsibilities
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Timely project completion relies on clear collaboration. The Client agrees to:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          <li>
            Provide complete, accurate project requirements, branding guidelines, business content,
            copy, product data, and media assets within the agreed schedule.
          </li>
          <li>
            Supply required third-party access credentials where applicable (such as domain
            registrars, hosting accounts, payment gateway merchant keys, or API accounts).
          </li>
          <li>
            Review staging previews and provide consolidated feedback or milestone approvals within
            reasonable turnaround windows so development progress is not stalled.
          </li>
        </ul>
      </section>

      {/* 04. Pricing & Quotations */}
      <section id="pricing" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          4. Pricing and Quotations
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Every website, web application, software tool, or automation system is custom-scoped to
          the Client&apos;s technical requirements. Because complexity, integrations, and timeline
          vary by project, flat rates are not pre-listed on this website.
        </p>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          <strong className="font-medium text-[#242426]">
            Project-specific fees, currency (e.g., INR or USD/AED), billing breakdown, and
            project-specific payment terms will always be finalized and agreed upon in writing in a
            formal quotation or proposal before any work begins.
          </strong>{' '}
          Unless explicitly included in the written quotation, third-party costs such as domain
          renewals, cloud hosting fees, paid API usage, App Store / Google Play developer accounts,
          and commercial font or stock media licenses are borne directly by the Client.
        </p>
      </section>

      {/* 05. Advance Payment Requirements */}
      <section id="advance" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          5. Advance Payment Requirements
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Work commences only after the Client approves the written scope and completes the agreed
          initial advance deposit (typically 30% to 50% of the total project fee, unless a custom
          schedule is specified in the quotation). This advance reserves dedicated development
          capacity, covers project architecture setup, and initiates initial design and engineering
          sprints.
        </p>
      </section>

      {/* 06. Milestone-Based Payments */}
      <section id="milestones" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          6. Milestone-Based Payments
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          For multi-phase software, web application, or e-commerce builds, remaining balances are
          divided into clearly defined milestone stages (for example: UI/design approval, core
          development staging build, and final testing/deployment handover). Each subsequent phase
          begins or unlocks production deployment upon receipt of the corresponding milestone
          payment. Final source code handover, live deployment to the Client&apos;s production
          domain, or store release builds require settlement of all due project balances.
        </p>
      </section>

      {/* 07. Payment Confirmation */}
      <section id="confirmation" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          7. Payment Confirmation
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Payments may be collected through authorized payment gateways (including Razorpay for
          domestic and international cards, UPI, net banking, or supported international methods) or
          other mutually agreed bank transfer channels. Once a transaction clears, a written payment
          confirmation and invoice/receipt detailing the amount paid and corresponding project
          milestone are sent to the Client&apos;s registered email address.
        </p>
      </section>

      {/* 08. Project Timelines & Delivery */}
      <section id="timelines" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          8. Project Timelines and Delivery
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Estimated delivery dates are provided in the project proposal and depend on prompt
          delivery of Client content, credentials, and milestone approvals. All deliverables are
          provided digitally as described in our{' '}
          <Link href="/shipping-policy" className="text-[#7D84EF] underline underline-offset-4">
            Shipping &amp; Delivery Policy
          </Link>
          . Delays caused by Client-side feedback lags, late content delivery, or scope expansions
          will proportionally extend the estimated delivery schedule.
        </p>
      </section>

      {/* 09. Revisions & Additional Work Charges */}
      <section id="revisions" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          9. Revisions and Additional Work Charges
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Each project proposal specifies the included revision rounds within the agreed scope
          (typically reasonable UI refinements, copy updates, and layout adjustments during staging
          review). Requests that introduce new pages, new software modules, unquoted third-party
          integrations, or structural redesigns after design sign-off constitute out-of-scope
          additions. Any additional work will be estimated and approved in writing with an updated
          fee and timeline prior to implementation.
        </p>
      </section>

      {/* 10. Intellectual Property & Ownership */}
      <section id="ip" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          10. Intellectual Property and Ownership
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Upon receipt of full and final payment for the agreed project, ownership of the custom
          deliverables specifically created for the Client (custom UI layouts, application code, and
          project builds) transfers to the Client, subject to the following:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          <li>
            Open-source libraries, frameworks, and third-party packages remain governed by their
            respective open-source or commercial licenses.
          </li>
          <li>
            Pre-existing developer utilities, boilerplate patterns, and non-client-specific code
            components remain the underlying engineering know-how of {businessConfig.providerName}.
          </li>
          <li>
            Unless a written Non-Disclosure Agreement (NDA) states otherwise,{' '}
            {businessConfig.providerName} retains the right to showcase completed non-confidential
            projects and live website screenshots in this portfolio and service listings.
          </li>
        </ul>
      </section>

      {/* 11. Client-Provided Content & Materials */}
      <section id="client-materials" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          11. Client-Provided Content and Materials
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          The Client represents and warrants that all text, trademarks, logos, photographs, product
          descriptions, videos, datasets, and third-party assets supplied for integration into the
          project are owned by the Client or properly licensed for commercial use. The Client agrees
          to indemnify {businessConfig.providerName} against claims arising from unauthorized or
          infringing materials supplied by the Client.
        </p>
      </section>

      {/* 12. Limitation of Liability */}
      <section id="liability" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          12. Limitation of Liability
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          While all code is engineered using industry best practices and tested before delivery,
          neither {businessConfig.providerName} nor any third-party hosting/API partner guarantees
          uninterrupted operation free from third-party outages, browser updates, external API
          deprecations, or unauthorized server modifications made after handover.
        </p>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          To the maximum extent permitted under applicable law, {businessConfig.providerName} shall
          not be liable for any indirect, incidental, consequential, or lost-profit damages, and
          total aggregate liability for any claim arising out of a project engagement shall not
          exceed the total fees actually paid by the Client for that specific project.
        </p>
      </section>

      {/* 13. Termination & Cancellation */}
      <section id="termination" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          13. Termination and Cancellation
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Either party may terminate an ongoing engagement in writing if the other party materially
          breaches agreed obligations and fails to cure the breach within 10 business days of
          written notice, or if the Client wishes to cancel a project mid-engagement. Any work
          completed up to the date of written cancellation notice, along with non-recoverable
          third-party costs incurred, will be settled in accordance with our{' '}
          <Link href="/refund-policy" className="text-[#7D84EF] underline underline-offset-4">
            Refund &amp; Cancellation Policy
          </Link>
          .
        </p>
      </section>

      {/* 14. Dispute Resolution & Governing Law */}
      <section id="governing-law" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          14. Dispute Resolution and Governing Law
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          In the event of any disagreement regarding deliverables, timelines, or billing, both
          parties agree to first attempt amicable resolution through good-faith written and call
          discussions within 15 days. These Terms &amp; Conditions are governed by and construed in
          accordance with the <strong className="font-medium text-[#242426]">laws of India</strong>,
          without regard to conflict-of-law principles. Any unresolved legal disputes shall be
          subject to the exclusive jurisdiction of the competent courts in{' '}
          <strong className="font-medium text-[#242426]">{businessConfig.region}</strong>.
        </p>
      </section>

      {/* 15. Contact Information */}
      <section id="contact" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          15. Contact Information
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Questions about these Terms &amp; Conditions or project agreements can be directed to:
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
            <strong>Region:</strong> {businessConfig.region}
          </p>
        </div>
      </section>
    </PolicyPageLayout>
  );
}
