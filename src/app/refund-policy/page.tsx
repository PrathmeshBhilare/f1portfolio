import type { Metadata } from 'next';
import Link from 'next/link';
import PolicyPageLayout, { type TocItem } from '@/components/layout/PolicyPageLayout';
import { businessConfig } from '@/config/business';

export const metadata: Metadata = {
  title: `Refund & Cancellation Policy | ${businessConfig.providerName}`,
  description:
    'Transparent, fair Refund & Cancellation Policy for custom website, software, mobile app, CRM, and automation projects delivered by Prathmesh Bhilare.',
};

const tocItems: TocItem[] = [
  { id: 'overview', number: '01', title: 'Overview & Fairness Principle' },
  { id: 'advance-conditions', number: '02', title: 'Advance Payment Conditions' },
  { id: 'cancellation-rules', number: '03', title: 'Project Cancellation Rules' },
  { id: 'eligibility', number: '04', title: 'Refund Eligibility' },
  { id: 'completed-work', number: '05', title: 'Work Already Completed' },
  { id: 'non-refundable', number: '06', title: 'Non-Refundable Completed Work & Applicable Costs' },
  { id: 'request-procedure', number: '07', title: 'Refund Requests & Processing Procedure' },
  { id: 'client-delays', number: '08', title: 'Delays Caused by Clients' },
  { id: 'missing-info', number: '09', title: 'Failure to Provide Required Project Information' },
  { id: 'duplicates', number: '10', title: 'Duplicate Payments & Incorrect Transactions' },
  { id: 'disputes', number: '11', title: 'Payment Dispute Procedure' },
  { id: 'billing-contact', number: '12', title: 'Billing & Refund Contact' },
];

export default function RefundPolicyPage() {
  return (
    <PolicyPageLayout
      eyebrow="Legal & Compliance"
      title="Refund & Cancellation Policy"
      handwrittenNote="~ fair terms proportional to actual project progress"
      subtitle={`This Refund & Cancellation Policy explains how project cancellations, milestone adjustments, and refund requests are handled fairly for custom digital services provided by ${businessConfig.providerName}.`}
      tocItems={tocItems}
      currentPath="/refund-policy"
    >
      {/* 01. Overview & Fairness Principle */}
      <section id="overview" className="scroll-mt-28 space-y-3">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          1. Overview and Fairness Principle
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Because websites, web applications, Android apps, CRM platforms, and automation
          workflows are custom-built digital services tailored to each client, refund eligibility is
          determined transparently based on actual project progress, completed deliverables, and
          the written project agreement or quotation approved prior to commencement—subject always
          to applicable consumer and commercial law.
        </p>
      </section>

      {/* 02. Advance Payment Conditions */}
      <section id="advance-conditions" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          2. Advance Payment Conditions
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Before starting development, an agreed initial advance deposit (specified in your
          project quotation) is collected to reserve dedicated engineering schedule capacity and
          begin technical planning.
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          <li>
            If you cancel a project in writing <strong className="font-medium text-[#242426]">before any discovery, design, or setup work has commenced</strong>,
            you are eligible for a full refund of the advance payment, subject only to deduction of
            non-recoverable payment gateway transaction fees or third-party purchases explicitly
            made at your request.
          </li>
          <li>
            Once discovery, UI design, environment configuration, or coding has begun, refund
            calculation transitions to a pro-rata assessment based on work completed as outlined
            below.
          </li>
        </ul>
      </section>

      {/* 03. Project Cancellation Rules */}
      <section id="cancellation-rules" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          3. Project Cancellation Rules
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Either the Client or {businessConfig.providerName} may request project cancellation by
          providing clear written notice via email ({businessConfig.email}) specifying the project
          name and reason for cancellation. Upon receipt of cancellation notice, active development
          work is paused immediately so no further billable hours accrue, and a final progress
          summary of completed deliverables is shared.
        </p>
      </section>

      {/* 04. Refund Eligibility */}
      <section id="eligibility" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          4. Refund Eligibility
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Clients may qualify for a full or partial refund under the following circumstances:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          <li>
            <strong className="font-medium text-[#242426]">Pre-Start Cancellation:</strong> Written
            cancellation submitted before project work or resource setup begins.
          </li>
          <li>
            <strong className="font-medium text-[#242426]">Partial Milestone Cancellation:</strong>{' '}
            Where a Client cancels mid-project and the advance or milestone funds already paid
            exceed the fair pro-rata value of work completed up to the cancellation date, the
            unused balance for unstarted stages is refunded.
          </li>
          <li>
            <strong className="font-medium text-[#242426]">Non-Delivery by Service Provider:</strong>{' '}
            If {businessConfig.providerName} is unable to deliver the agreed project deliverables
            for reasons not caused by Client delays or scope changes, payments corresponding to
            undelivered milestones are refunded fairly.
          </li>
          <li>
            <strong className="font-medium text-[#242426]">Duplicate or Erroneous Charges:</strong>{' '}
            Overpayments or duplicate gateway charges are fully refunded upon verification.
          </li>
        </ul>
      </section>

      {/* 05. Work Already Completed */}
      <section id="completed-work" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          5. Work Already Completed
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          When a project is cancelled after work has started, {businessConfig.providerName} prepares
          an itemized breakdown showing completed pages, code modules, design assets, and staging
          work delivered up to the cancellation timestamp. Clients retain access to any paid,
          completed deliverables once the proportional value of completed work is settled, and any
          excess prepaid balance beyond completed work is refunded.
        </p>
      </section>

      {/* 06. Non-Refundable Completed Work & Applicable Costs */}
      <section id="non-refundable" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          6. Non-Refundable Completed Work and Applicable Costs
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          Subject to applicable law, the following items are non-refundable once delivered or
          incurred:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          <li>
            Milestones that have already been completed, demonstrated via staging previews,
            approved by the Client, or deployed live.
          </li>
          <li>
            Third-party costs purchased or subscribed specifically for the Client&apos;s project
            (such as domain name registrations, cloud hosting tiers, commercial templates/plugins,
            or third-party API credits), which remain transferable to the Client&apos;s account.
          </li>
          <li>
            Non-recoverable payment gateway processing fees or currency conversion charges deducted
            by financial intermediaries on original settlement, except in cases of service provider
            non-delivery or duplicate payment error.
          </li>
        </ul>
      </section>

      {/* 07. Refund Requests & Processing Procedure */}
      <section id="request-procedure" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          7. Refund Requests and Processing Procedure
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          To request a cancellation or refund review:
        </p>
        <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          <li>
            Send an email to{' '}
            <a href={`mailto:${businessConfig.email}`} className="text-[#7D84EF] underline">
              {businessConfig.email}
            </a>{' '}
            with the subject line <em>&ldquo;Refund / Cancellation Request — [Project Name]&rdquo;</em>.
          </li>
          <li>
            Include your full name, payment reference / transaction ID, payment date, and a clear
            summary of your request.
          </li>
          <li>
            Your request will be acknowledged within 2 business days and reviewed against project
            milestones within 5 to 7 business days.
          </li>
          <li>
            Once approved, refunds are initiated back to your original payment method (via Razorpay
            or the originating bank channel). Settlement into your bank or card statement typically
            takes 7 to 14 business days depending on your issuing bank and international card network
            timelines.
          </li>
        </ol>
      </section>

      {/* 08. Delays Caused by Clients */}
      <section id="client-delays" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          8. Delays Caused by Clients
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          If project progress pauses due to delayed approvals, repeated schedule rescheduling, or
          missing feedback from the Client, the project timeline adjusts accordingly. Client-caused
          schedule delays do not render already-completed engineering work refundable.
        </p>
      </section>

      {/* 09. Failure to Provide Required Project Information */}
      <section id="missing-info" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          9. Failure to Provide Required Project Information
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          If essential assets, login credentials, business copy, or review decisions remain
          unprovided for more than 30 consecutive days despite written follow-up reminders, the
          project will be marked as &ldquo;On Hold.&rdquo; Completed work up to the hold date remains
          billable, and unstarted milestone balances remain governed by Section 4 above if the
          Client elects to formally cancel instead of resuming.
        </p>
      </section>

      {/* 10. Duplicate Payments & Incorrect Transactions */}
      <section id="duplicates" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          10. Duplicate Payments and Incorrect Transactions
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          If you are accidentally charged twice for the same invoice, or submit an incorrect
          payment amount due to a technical or checkout error, please notify us immediately at{' '}
          <a href={`mailto:${businessConfig.email}`} className="text-[#7D84EF] underline">
            {businessConfig.email}
          </a>{' '}
          with both transaction IDs. Upon verification, 100% of the duplicate or excess amount will
          be refunded promptly via the original payment method without deduction.
        </p>
      </section>

      {/* 11. Payment Dispute Procedure */}
      <section id="disputes" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          11. Payment Dispute Procedure
        </h2>
        <p className="text-sm sm:text-base font-sans font-light text-[#242426]/80 leading-relaxed">
          If you notice an unrecognized charge or disagree with a billing milestone, we encourage
          you to contact us directly first via email or phone/WhatsApp so we can investigate and
          resolve the issue transparently within 5 business days. This direct resolution step helps
          prevent unnecessary payment delays, while fully respecting your statutory rights to use
          formal bank or payment gateway (Razorpay) dispute resolution channels when required.
        </p>
      </section>

      {/* 12. Billing & Refund Contact */}
      <section id="billing-contact" className="scroll-mt-28 space-y-3 pt-6 border-t border-[#DCDAD4]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
          12. Billing and Refund Support Contact
        </h2>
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
            <strong>Related:</strong>{' '}
            <Link href="/terms" className="text-[#7D84EF] underline">
              Terms &amp; Conditions
            </Link>{' '}
            ·{' '}
            <Link href="/contact" className="text-[#7D84EF] underline">
              Contact Us
            </Link>
          </p>
        </div>
      </section>
    </PolicyPageLayout>
  );
}
