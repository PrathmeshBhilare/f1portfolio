'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Mail, MessageSquare } from 'lucide-react';
import { businessConfig } from '@/config/business';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    phone: string;
    message: string;
    referenceId: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, message }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || 'Unable to submit your enquiry. Please check your details.');
        setSubmitting(false);
        return;
      }

      setSubmittedData({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        message: message.trim(),
        referenceId: data.referenceId || 'SUBMITTED',
      });
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch {
      setError('Network error while sending your message. Please use email or WhatsApp directly.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedData) {
    const mailtoSubject = encodeURIComponent(
      `Project Enquiry [${submittedData.referenceId}] from ${submittedData.name}`
    );
    const mailtoBody = encodeURIComponent(
      `Name: ${submittedData.name}\nEmail: ${submittedData.email}\nPhone: ${submittedData.phone}\n\nMessage:\n${submittedData.message}`
    );
    const waText = encodeURIComponent(
      `Hi Prathmesh, I submitted an enquiry (${submittedData.referenceId}).\nName: ${submittedData.name}\nEmail: ${submittedData.email}\nMessage: ${submittedData.message}`
    );

    return (
      <div className="bg-[#FAF8F5] border border-[#DCDAD4] rounded-xl p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <span className="text-xs font-sans uppercase tracking-wider text-emerald-700 font-semibold">
              Reference #{submittedData.referenceId}
            </span>
            <h3 className="font-serif text-2xl text-[#242426] mt-0.5">
              Enquiry Received
            </h3>
            <p className="text-sm font-sans text-[#666666] mt-1 leading-relaxed">
              Thank you, {submittedData.name}. Your enquiry has been logged and we respond within{' '}
              {businessConfig.responseTime}. For urgent discussions, you can also send this summary directly via email or WhatsApp below.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={`mailto:${businessConfig.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#242426] hover:bg-[#7D84EF] text-white text-xs font-sans font-medium rounded-full transition-colors"
          >
            <Mail size={14} />
            <span>Open in Email App</span>
          </a>

          <a
            href={`https://wa.me/${businessConfig.phoneRaw}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#DCDAD4] hover:border-emerald-600 text-[#242426] text-xs font-sans font-medium rounded-full transition-colors"
          >
            <MessageSquare size={14} className="text-emerald-600" />
            <span>Send via WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setSubmittedData(null)}
            className="px-4 py-2.5 text-xs font-sans text-[#666666] hover:text-[#242426] underline"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {error && (
        <div
          role="alert"
          className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2.5 text-xs sm:text-sm font-sans text-red-700"
        >
          <AlertCircle size={16} className="shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div>
        <label
          htmlFor="contact-name"
          className="block text-xs uppercase tracking-wider font-sans font-semibold text-[#242426] mb-2"
        >
          Full Name <span className="text-[#E2455F]">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name or business representative"
          className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#DCDAD4] focus:border-[#7D84EF] focus:bg-white focus:outline-none rounded-lg text-sm font-sans text-[#242426] placeholder:text-[#666666]/60 transition-colors"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs uppercase tracking-wider font-sans font-semibold text-[#242426] mb-2"
          >
            Email Address <span className="text-[#E2455F]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#DCDAD4] focus:border-[#7D84EF] focus:bg-white focus:outline-none rounded-lg text-sm font-sans text-[#242426] placeholder:text-[#666666]/60 transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs uppercase tracking-wider font-sans font-semibold text-[#242426] mb-2"
          >
            Phone / WhatsApp <span className="text-[#E2455F]">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 or +971 ..."
            className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#DCDAD4] focus:border-[#7D84EF] focus:bg-white focus:outline-none rounded-lg text-sm font-sans text-[#242426] placeholder:text-[#666666]/60 transition-colors"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs uppercase tracking-wider font-sans font-semibold text-[#242426] mb-2"
        >
          Project Details or Support Message <span className="text-[#E2455F]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your website, software, automation requirement, or billing/support query..."
          className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#DCDAD4] focus:border-[#7D84EF] focus:bg-white focus:outline-none rounded-lg text-sm font-sans text-[#242426] placeholder:text-[#666666]/60 transition-colors resize-y"
        />
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#242426] hover:bg-[#7D84EF] disabled:opacity-60 text-white text-sm font-sans font-medium rounded-full transition-colors cursor-pointer"
        >
          <span>{submitting ? 'Sending Enquiry...' : 'Send Enquiry'}</span>
          <Send size={15} />
        </button>

        <span className="text-xs font-sans text-[#666666]">
          Typical response: {businessConfig.responseTime}
        </span>
      </div>
    </form>
  );
}
