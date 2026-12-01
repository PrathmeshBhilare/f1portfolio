import type { Metadata } from 'next';
import {
  Mail,
  Phone,
  MessageSquare,
  MapPin,
  Clock,
  ArrowUpRight,
  HelpCircle,
} from 'lucide-react';
import PolicyPageLayout from '@/components/layout/PolicyPageLayout';
import { InstagramIcon } from '@/components/Icons';
import { businessConfig } from '@/config/business';

export const metadata: Metadata = {
  title: `Contact Us | ${businessConfig.providerName} — Business Enquiries & Client Support`,
  description:
    'Contact Prathmesh Bhilare for website development, custom software, automation projects, billing enquiries, or client support via verified email, phone, WhatsApp, and Instagram.',
};

export default function ContactPage() {
  return (
    <PolicyPageLayout
      eyebrow="Contact Us"
      title="Let's Discuss Your Project or Support Enquiry."
      handwrittenNote="~ direct communication, no layers"
      subtitle="Reach out directly for new project quotations, existing client support, invoice or payment verification queries, or technical consultations across India, UAE (Dubai), and international time zones."
      currentPath="/contact"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left Column: Direct Contact Channels */}
        <div className="lg:col-span-6 bg-white border border-[#DCDAD4] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="pb-4 border-b border-[#DCDAD4]">
            <span className="font-handwritten text-[#7D84EF] text-xl block">
              verified contact information
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#242426] font-normal">
              Direct Channels
            </h2>
          </div>

          <div className="space-y-5 text-sm font-sans">
            {/* Business Email */}
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#7D84EF]/10 text-[#7D84EF] flex items-center justify-center shrink-0">
                <Mail size={18} />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] uppercase tracking-wider text-[#666666] font-semibold block">
                  Business &amp; Support Email
                </span>
                <a
                  href={`mailto:${businessConfig.email}`}
                  className="font-medium text-[#242426] hover:text-[#7D84EF] transition-colors break-all"
                >
                  {businessConfig.email}
                </a>
                <p className="text-xs text-[#666666] mt-0.5">
                  For project scopes, formal quotations, billing queries, and policy requests.
                </p>
              </div>
            </div>

            {/* Phone & WhatsApp */}
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                <Phone size={18} />
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#666666] font-semibold block">
                  Phone &amp; WhatsApp
                </span>
                <div className="flex flex-wrap items-center gap-3 mt-0.5">
                  <a
                    href={`tel:+${businessConfig.phoneRaw}`}
                    className="font-medium text-[#242426] hover:text-[#7D84EF] transition-colors"
                  >
                    {businessConfig.phoneDisplay}
                  </a>
                  <a
                    href={businessConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-50 border border-emerald-200 rounded-full text-xs text-emerald-700 hover:bg-emerald-100 transition-colors"
                  >
                    <MessageSquare size={11} />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Operating Region / Optional Address */}
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] border border-[#DCDAD4] text-[#242426] flex items-center justify-center shrink-0">
                <MapPin size={18} />
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#666666] font-semibold block">
                  {businessConfig.placeholders.officeAddress
                    ? 'Business Address'
                    : 'Operating Location'}
                </span>
                <p className="font-medium text-[#242426]">
                  {businessConfig.placeholders.officeAddress || businessConfig.region}
                </p>
                <p className="text-xs text-[#666666] mt-0.5">
                  Remote consultation &amp; digital service delivery across{' '}
                  {businessConfig.targetMarkets.join(', ')}.
                </p>
              </div>
            </div>

            {/* Instagram */}
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] border border-[#DCDAD4] text-[#242426] flex items-center justify-center shrink-0">
                <InstagramIcon size={18} />
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#666666] font-semibold block">
                  Instagram
                </span>
                <a
                  href={businessConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#242426] hover:text-[#7D84EF] transition-colors"
                >
                  <span>{businessConfig.instagramHandle}</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Support Hours & Direct Messaging Actions */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white border border-[#DCDAD4] rounded-xl p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2 text-[#242426] pb-4 border-b border-[#DCDAD4]">
              <HelpCircle size={18} className="text-[#7D84EF]" />
              <h2 className="font-serif text-2xl sm:text-3xl font-normal">
                Enquiry &amp; Client Support Hours
              </h2>
            </div>

            <div className="space-y-3.5 text-sm font-sans text-[#666666] leading-relaxed">
              <div className="flex items-center gap-2 text-[#242426]">
                <Clock size={15} className="text-[#7D84EF] shrink-0" />
                <span className="font-medium">{businessConfig.supportHours}</span>
              </div>
              <p>
                New project scoping enquiries, active milestone updates, payment confirmation
                requests, and post-delivery support queries are answered{' '}
                <strong className="font-medium text-[#242426]">
                  {businessConfig.responseTime.toLowerCase()}
                </strong>
                .
              </p>
              <p>
                For payment-related, invoice, or refund requests, please include your project name
                and payment reference ID when emailing or messaging so your request can be
                prioritized promptly.
              </p>
            </div>

            <div className="pt-4 border-t border-[#DCDAD4] flex flex-wrap gap-3">
              <a
                href={`mailto:${businessConfig.email}?subject=Project%20or%20Support%20Enquiry`}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#242426] hover:bg-[#7D84EF] text-white text-xs font-sans font-medium rounded-full transition-colors"
              >
                <Mail size={14} />
                <span>Send an Email</span>
              </a>

              <a
                href={businessConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FAF8F5] border border-[#DCDAD4] hover:border-emerald-600 text-[#242426] text-xs font-sans font-medium rounded-full transition-colors"
              >
                <MessageSquare size={14} className="text-emerald-600" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </PolicyPageLayout>
  );
}
