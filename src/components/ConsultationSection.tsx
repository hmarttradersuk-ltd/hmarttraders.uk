import React, { useState } from 'react';
import { CheckCircle2, Clock, Globe2, Mail, Phone } from 'lucide-react';
import { COMPANY } from '../data/company';
import { ScrollReveal, SectionScrollZoom, SkewUpReveal } from './ScrollMotion';

const PROJECT_TYPES = [
  'Mobile App',
  'Custom Software',
  'E-Commerce',
  'Plugins & APIs',
  'Shopify Store',
  'Supplier B2B',
  'Amazon Software',
  'Other',
] as const;

const BUDGET_TIERS = [
  '£1,500 – £5,000',
  '£5,000 – £15,000',
  '£15,000+',
  'Ongoing Support',
] as const;

interface FormState {
  fullName: string;
  companyName: string;
  designation: string;
  email: string;
  selectedTypes: string[];
  budget: string;
  brief: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  companyName: '',
  designation: '',
  email: '',
  selectedTypes: ['Custom Software'],
  budget: BUDGET_TIERS[1],
  brief: '',
};

export function ConsultationSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<'fullName' | 'companyName' | 'email' | 'selectedTypes' | 'brief', string>>
  >({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [website, setWebsite] = useState('');

  const toggleProjectType = (type: string) => {
    setForm((prev) => {
      const exists = prev.selectedTypes.includes(type);
      const next = exists
        ? prev.selectedTypes.filter((item) => item !== type)
        : [...prev.selectedTypes, type];
      return { ...prev, selectedTypes: next };
    });
  };

  const validate = (): boolean => {
    const nextErrors: Partial<
      Record<'fullName' | 'companyName' | 'email' | 'selectedTypes' | 'brief', string>
    > = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!form.companyName.trim()) {
      nextErrors.companyName = 'Please enter your company name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid business email address.';
    }
    if (form.selectedTypes.length === 0) {
      nextErrors.selectedTypes = 'Please select one of these options.';
    }
    if (form.brief.trim().length < 15) {
      nextErrors.brief = 'Please outline your project or support brief (minimum 15 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitError(null);
    if (!validate()) return;
    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName,
          companyName: form.companyName,
          designation: form.designation,
          email: form.email,
          selectedTypes: form.selectedTypes,
          budget: form.budget,
          brief: form.brief,
          website,
        }),
      });
      let payload: { ok?: boolean; ref?: string; error?: string } = {};
      try {
        payload = (await response.json()) as typeof payload;
      } catch {
        payload = {};
      }
      if (!response.ok || !payload.ok) {
        setSubmitError(
          payload.error ||
            'We could not send your message right now. Please email us directly at inquiry@hmarttraders.uk.',
        );
        return;
      }
      setSubmittedRef(payload.ref || `HMT-${String(Date.now()).slice(-6)}`);
    } catch {
      setSubmitError(
        'Network error — we could not send your message. Please check your connection and try again, or email inquiry@hmarttraders.uk.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedRef(null);
    setSubmitError(null);
    setWebsite('');
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 border-t border-neutral-800 bg-[#141518] text-white overflow-x-clip"
    >
      <SectionScrollZoom>
        <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Engineering Contact, Agency Focus & Hours */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#E84A1A]">
                Let&apos;s Work · Contact &amp; Quote
              </p>
              <SkewUpReveal>
                <h2
                  className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-3 leading-[1.08]"
                  style={{ textWrap: 'balance' }}
                >
                  Have an idea? Let&apos;s engineer it properly.
                </h2>
              </SkewUpReveal>
              <p className="text-[15px] text-neutral-300 leading-relaxed mt-4">
                Tell us what you are building, select your scope and budget range, and connect
                directly with our UK engineering team.
              </p>
            </div>

            <div className="divide-y divide-neutral-800 border-t border-b border-neutral-800 text-sm">
              {/* Official Contact Email */}
              <div className="py-5 flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#E84A1A] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">
                    Official Email &amp; Client Support
                  </p>
                  <a
                    href={`mailto:${COMPANY.contactEmailMailto}`}
                    className="font-mono text-[#E84A1A] hover:text-white transition-colors mt-1 inline-block font-semibold"
                  >
                    {COMPANY.contactEmail}
                  </a>
                  <p className="text-neutral-400 text-xs mt-1">
                    For project quotes, consultations, and ongoing client support.
                  </p>
                </div>
              </div>

              {/* Official Contact Phone — Urgent Enquiries */}
              <div className="py-5 flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#E84A1A] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Phone — Urgent Enquiries</p>
                  <a
                    href={`tel:${COMPANY.contactPhoneTel}`}
                    className="font-mono text-[#E84A1A] hover:text-white transition-colors mt-1 inline-block font-semibold"
                  >
                    {COMPANY.contactPhone}
                  </a>
                  <p className="text-neutral-400 text-xs mt-1 leading-relaxed">
                    Telephone support is reserved for urgent matters that genuinely require immediate
                    attention. For general enquiries, project discussions, quotations and ongoing
                    support, please contact us by email. Our team will respond as soon as possible.
                  </p>
                </div>
              </div>

              {/* Merged Agency Focus */}
              <div className="py-5 flex items-start gap-3.5">
                <Globe2 className="w-4 h-4 text-[#E84A1A] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">
                    Agency Focus · UK &amp; Local Suppliers
                  </p>
                  <p className="text-neutral-400 mt-1 leading-relaxed">
                    {COMPANY.name} ({COMPANY.businessLine}) delivers bespoke software systems,
                    mobile apps, Shopify builds, B2B supplier portals, and Amazon automation.
                  </p>
                </div>
              </div>

              {/* Support Hours */}
              <div className="py-5 flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-[#E84A1A] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Support &amp; Consultation Hours</p>
                  <p className="text-neutral-400 mt-1">
                    Monday – Friday: 09:00 – 18:00 GMT / BST (Flexible discovery slots available)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Dark Quote Form with Rounded Toggle Buttons */}
          <ScrollReveal variant="zoom-in" className="lg:col-span-7 bg-[#1B1D22] rounded-2xl border border-neutral-800 p-7 lg:p-10">
            {submittedRef ? (
              <div className="py-8 space-y-5">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-white">
                  <CheckCircle2 className="w-5 h-5 text-[#E84A1A]" aria-hidden="true" />
                  <span>Thank you! Submission Received — Ref. {submittedRef}</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  We have logged your brief, {form.fullName}
                </h3>
                <p className="text-sm text-neutral-300 leading-relaxed max-w-xl">
                  Your inquiry covering <strong>{form.selectedTypes.join(', ')}</strong> (
                  <strong>{form.budget}</strong>) for <strong>{form.companyName}</strong> is with{' '}
                  <strong>{COMPANY.name}</strong>. We will reply to{' '}
                  <span className="font-medium text-white">{form.email}</span> from{' '}
                  <span className="font-mono text-[#E84A1A]">{COMPANY.contactEmail}</span>.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={`mailto:${COMPANY.contactEmailMailto}?subject=${encodeURIComponent(
                      `Project Inquiry [${submittedRef}] — ${form.companyName}`
                    )}&body=${encodeURIComponent(
                      `Reference: ${submittedRef}\nName: ${form.fullName}\nCompany: ${form.companyName}${
                        form.designation ? ` (${form.designation})` : ''
                      }\nEmail: ${form.email}\nScope: ${form.selectedTypes.join(
                        ', '
                      )}\nBudget: ${form.budget}\n\nProject Brief:\n${form.brief}`
                    )}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#E84A1A] hover:bg-[#D03E12] rounded-full transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Send via Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#141518] border border-neutral-700 hover:border-white rounded-full transition-colors"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-neutral-300 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Full name"
                      className="w-full px-4 py-3 text-sm bg-[#141518] rounded-lg border border-neutral-700 text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#E84A1A]"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-[#FF7A59] mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-neutral-300 mb-1.5"
                    >
                      Business Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="Enter your business email"
                      className="w-full px-4 py-3 text-sm bg-[#141518] rounded-lg border border-neutral-700 text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#E84A1A]"
                    />
                    {errors.email && (
                      <p className="text-xs text-[#FF7A59] mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold text-neutral-300 mb-1.5"
                    >
                      Company Name *
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={form.companyName}
                      onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                      placeholder="Company name"
                      className="w-full px-4 py-3 text-sm bg-[#141518] rounded-lg border border-neutral-700 text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#E84A1A]"
                    />
                    {errors.companyName && (
                      <p className="text-xs text-[#FF7A59] mt-1">{errors.companyName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-designation"
                      className="block text-xs font-semibold text-neutral-300 mb-1.5"
                    >
                      Your Designation
                    </label>
                    <input
                      id="contact-designation"
                      type="text"
                      value={form.designation}
                      onChange={(e) => setForm({ ...form, designation: e.target.value })}
                      placeholder="e.g. Operations Director"
                      className="w-full px-4 py-3 text-sm bg-[#141518] rounded-lg border border-neutral-700 text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#E84A1A]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-brief"
                    className="block text-xs font-semibold text-neutral-300 mb-1.5"
                  >
                    Write Your Message *
                  </label>
                  <textarea
                    id="contact-brief"
                    rows={4}
                    value={form.brief}
                    onChange={(e) => setForm({ ...form, brief: e.target.value })}
                    placeholder="Write your message or technical requirements"
                    className="w-full px-4 py-3 text-sm bg-[#141518] rounded-lg border border-neutral-700 text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#E84A1A]"
                  />
                  {errors.brief && (
                    <p className="text-xs text-[#FF7A59] mt-1">{errors.brief}</p>
                  )}
                </div>

                {/* Buzz-Style Rounded Interactive Pill Checkboxes */}
                <div>
                  <p className="text-sm font-semibold text-white mb-3">I am interested in</p>
                  <div className="flex flex-wrap gap-2.5">
                    {PROJECT_TYPES.map((type) => {
                      const isSelected = form.selectedTypes.includes(type);
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => toggleProjectType(type)}
                          aria-pressed={isSelected}
                          className={`px-4 py-2 text-xs font-semibold rounded-full border transition-all duration-200 whitespace-nowrap ${
                            isSelected
                              ? 'bg-[#E84A1A] text-white border-[#E84A1A]'
                              : 'bg-[#141518] text-neutral-300 border-neutral-700 hover:border-[#E84A1A] hover:text-white'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                  {errors.selectedTypes && (
                    <p className="text-xs text-[#FF7A59] mt-2">{errors.selectedTypes}</p>
                  )}
                </div>

                {/* Buzz-Style Rounded Interactive Budget Radios */}
                <div>
                  <p className="text-sm font-semibold text-white mb-3">My budget is</p>
                  <div className="flex flex-wrap gap-2.5">
                    {BUDGET_TIERS.map((tier) => {
                      const isSelected = form.budget === tier;
                      return (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setForm({ ...form, budget: tier })}
                          aria-pressed={isSelected}
                          className={`px-4 py-2 text-xs font-mono font-semibold rounded-full border transition-all duration-200 whitespace-nowrap ${
                            isSelected
                              ? 'bg-[#E84A1A] text-white border-[#E84A1A]'
                              : 'bg-[#141518] text-neutral-300 border-neutral-700 hover:border-[#E84A1A] hover:text-white'
                          }`}
                        >
                          {tier}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Honeypot (hidden from users, traps bots) */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Leave this field empty</label>
                  <input
                    id="contact-website"
                    type="text"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {submitError && (
                  <p
                    role="alert"
                    className="text-sm text-[#FF7A59] bg-[#2A1512] border border-[#7A2E1E] rounded-lg px-4 py-3"
                  >
                    {submitError}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-neutral-400">
                    Direct email:{' '}
                    <a
                      href={`mailto:${COMPANY.contactEmailMailto}`}
                      className="font-mono text-white hover:text-[#E84A1A] transition-colors"
                    >
                      {COMPANY.contactEmail}
                    </a>
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-8 py-3.5 text-sm font-semibold text-white bg-[#E84A1A] hover:bg-[#D03E12] rounded-full transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {submitting ? 'Sending…' : 'Submit'}
                  </button>
                </div>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
      </SectionScrollZoom>
    </section>
  );
}
