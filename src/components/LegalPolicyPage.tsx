import React from 'react';
import { ArrowLeft, ExternalLink, Mail } from 'lucide-react';
import { COMPANY } from '../data/company';
import { LEGAL_DOCUMENTS, type LegalPageId } from '../data/legalPolicies';
import { getPolicyPath } from '../data/seoRoutes';

interface LegalPolicyPageProps {
  activePolicyId: LegalPageId;
  onSelectPolicy: (id: LegalPageId) => void;
  onBackHome: () => void;
}

export function LegalPolicyPage({
  activePolicyId,
  onSelectPolicy,
  onBackHome,
}: LegalPolicyPageProps) {
  const doc = LEGAL_DOCUMENTS.find((d) => d.id === activePolicyId) ?? LEGAL_DOCUMENTS[0];

  return (
    <section className="py-14 lg:py-20 bg-white flex-1">
      <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8">
        {/* Back Action & Clean Unboxed Metadata */}
        <div className="pb-8 border-b border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#141518] hover:text-[#E84A1A] transition-colors self-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E84A1A]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to {COMPANY.shortName}</span>
          </button>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-500">
            <span className="font-semibold text-[#141518]">{COMPANY.name}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{COMPANY.domain}</span>
            <span aria-hidden="true">·</span>
            <span>Last Updated: {doc.lastUpdated}</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Legal Navigation Column */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="rounded-xl border border-neutral-200 bg-[#FAFAFB] p-5">
              <p className="font-display text-xs font-bold tracking-wide text-[#141518] pb-3 border-b border-neutral-200">
                Legal &amp; Compliance Documents
              </p>
              <nav className="mt-3 space-y-1" aria-label="Legal Policy Navigation">
                {LEGAL_DOCUMENTS.map((item) => {
                  const isActive = item.id === doc.id;
                  return (
                    <a
                      key={item.id}
                      href={getPolicyPath(item.id)}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectPolicy(item.id);
                      }}
                      className={`block px-3.5 py-2.5 text-sm font-medium rounded-lg transition-colors duration-150 ${
                        isActive
                          ? 'bg-[#141518] text-white font-semibold'
                          : 'text-neutral-700 hover:bg-white hover:text-[#141518]'
                      }`}
                    >
                      {item.navLabel}
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-[#F4F5F7] p-5 space-y-3">
              <p className="font-display text-xs font-bold text-[#141518]">
                Compliance &amp; Support Desk
              </p>
              <p className="text-xs text-neutral-600 leading-relaxed">
                For data protection requests, cookie preference assistance, or commercial billing
                queries regarding {COMPANY.domain}, contact our compliance desk directly.
              </p>
              <div className="pt-1">
                <a
                  href={`mailto:${COMPANY.contactEmailMailto}`}
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#E84A1A] hover:text-[#D03E12] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{COMPANY.contactEmail}</span>
                </a>
              </div>
            </div>
          </aside>

          {/* Right Document Content Column */}
          <article className="lg:col-span-8 max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#E84A1A]">
              Legal &amp; Policy Documentation
            </p>
            <h1
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#141518] mt-2"
              style={{ textWrap: 'balance' }}
            >
              {doc.title}
            </h1>
            <p className="text-xs text-neutral-500 mt-3">
              Effective Date: {doc.effectiveDate} · Applies to {COMPANY.websiteUrl}
            </p>

            <p className="mt-6 text-base text-[#141518] font-medium leading-relaxed pb-8 border-b border-neutral-200">
              {doc.summary}
            </p>

            <div className="mt-8 space-y-10">
              {doc.sections.map((section) => (
                <section key={section.heading} className="space-y-3.5">
                  <h2 className="font-display text-xl font-bold text-[#141518]">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-[15px] text-neutral-700 leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="space-y-2.5 pt-1 text-[15px] text-neutral-700 leading-relaxed list-disc pl-5 marker:text-[#E84A1A]">
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                  {section.links && (
                    <div className="pt-2 space-y-2">
                      {section.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm font-semibold text-[#E84A1A] hover:text-[#D03E12] transition-colors w-fit"
                        >
                          <span>{link.label}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
