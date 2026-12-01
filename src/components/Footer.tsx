import React from 'react';
import { ArrowRight, ArrowUp } from 'lucide-react';
import { COMPANY, SERVICE_DIRECTORY, type ServiceTabId } from '../data/company';
import { LEGAL_DOCUMENTS, type LegalPageId } from '../data/legalPolicies';
import type { GuidePageId } from '../data/solutionGuides';
import { getGuidePath, getPolicyPath } from '../data/seoRoutes';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onSelectService: (tab: ServiceTabId) => void;
  onSelectPolicy: (id: LegalPageId) => void;
  onSelectGuide: (id: GuidePageId) => void;
  onNavigateSection: (sectionId: string) => void;
}

// Dedicated guide pages ordered strictly short-to-long by character length (22 -> 22 -> 26 -> 27 -> 29 -> 30)
const PRIMARY_CAPABILITY_GUIDES: { label: string; guideId: GuidePageId }[] = [
  { label: 'Digital Products Guide', guideId: 'guide-digital-products' },
  { label: 'Plugins & Integrations', guideId: 'guide-plugins-integrations' },
  { label: 'Shopify & E-Commerce Guide', guideId: 'guide-shopify-ecommerce' },
  { label: 'Custom Software Development', guideId: 'guide-software-development' },
  { label: 'Supplier Technology Solutions', guideId: 'guide-supplier-technology' },
  { label: 'Mobile Application Development', guideId: 'guide-mobile-applications' },
];

// Exact required Company column order: FAQs -> About Us -> Our Journey -> Engineering Process -> Contact & Consultation
const COMPANY_LINKS = [
  { label: 'FAQs', type: 'section' as const, target: 'faq' },
  { label: 'About Us', type: 'section' as const, target: 'about' },
  { label: 'Our Journey', type: 'section' as const, target: 'journey' },
  { label: 'Engineering Process', type: 'guide' as const, target: 'guide-engineering-process' as GuidePageId },
  { label: 'Contact & Consultation', type: 'section' as const, target: 'contact' },
] as const;

// Service Tracks sorted short-to-long by title length (14 -> 15 -> 19 -> 20 -> 21 -> 22)
const SORTED_SERVICE_TRACKS = [...SERVICE_DIRECTORY].sort(
  (a, b) => a.title.length - b.title.length
);

// Legal & Policies sorted short-to-long by navLabel length (10 -> 13 -> 14 -> 20 -> 23)
const SORTED_LEGAL_DOCUMENTS = [...LEGAL_DOCUMENTS].sort(
  (a, b) => a.navLabel.length - b.navLabel.length
);

export function Footer({
  onSelectService,
  onSelectPolicy,
  onSelectGuide,
  onNavigateSection,
}: FooterProps) {
  return (
    <footer className="bg-[#0F1013] text-neutral-300 border-t border-neutral-200">
      {/* Top Direct Engineering CTA Strip (compact white background) */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#141518]">
            Need custom software, mobile applications, or digital products?
          </h2>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('contact');
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E84A1A] hover:bg-[#D03E12] text-xs font-semibold text-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141518]"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Multi-Column Navigation */}
      <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8 pt-14 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-neutral-800/90">
          {/* Column 1: Brand & Company Identity */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('top');
              }}
              className="inline-flex flex-col select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E84A1A] rounded-sm"
              aria-label={`${COMPANY.name} Home`}
            >
              <BrandMark variant="full" theme="dark" />
            </a>

            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              UK-registered limited company delivering custom software engineering, native &amp;
              cross-platform mobile applications, commercial digital products, and tailored digital
              services.
            </p>

            <div className="pt-1 space-y-1.5 text-xs">
              <p className="text-neutral-400 font-mono">Official Domains &amp; Inquiries</p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <a
                  href={COMPANY.websiteUrl}
                  className="font-mono text-neutral-300 hover:text-[#E84A1A] transition-colors"
                >
                  {COMPANY.domain}
                </a>
                <span className="text-neutral-600" aria-hidden="true">
                  ·
                </span>
                <a
                  href={`mailto:${COMPANY.contactEmailMailto}`}
                  className="font-mono font-semibold text-white hover:text-[#E84A1A] transition-colors"
                >
                  {COMPANY.contactEmail}
                </a>
                <span className="text-neutral-600" aria-hidden="true">
                  ·
                </span>
                <a
                  href={`tel:${COMPANY.contactPhoneTel}`}
                  className="font-mono font-semibold text-white hover:text-[#E84A1A] transition-colors"
                >
                  {COMPANY.contactPhone}
                </a>
              </div>
            </div>
          </div>

          {/* Column 1: Services & Capabilities (Dedicated Guides) */}
          <div className="lg:col-span-2 space-y-3.5">
            <p className="font-display text-xs font-semibold tracking-wide text-white">
              Services &amp; Capabilities
            </p>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              {PRIMARY_CAPABILITY_GUIDES.map((item) => (
                <li key={item.guideId}>
                  <a
                    href={getGuidePath(item.guideId)}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectGuide(item.guideId);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Services Tracks (Live Previews) */}
          <div className="lg:col-span-2 space-y-3.5">
            <p className="font-display text-xs font-semibold tracking-wide text-white">
              Services Tracks
            </p>
            <ul className="grid grid-cols-1 gap-2 text-xs text-neutral-400">
              {SORTED_SERVICE_TRACKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`/#preview-${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectService(item.id);
                    }}
                    className="hover:text-[#E84A1A] transition-colors"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Legal & Policies (ordered short-to-long) */}
          <div className="lg:col-span-2 space-y-3.5">
            <p className="font-display text-xs font-semibold tracking-wide text-white">
              Legal &amp; Policies
            </p>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              {SORTED_LEGAL_DOCUMENTS.map((doc) => (
                <li key={doc.id}>
                  <a
                    href={getPolicyPath(doc.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectPolicy(doc.id);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {doc.navLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Company Navigation (exact order: FAQs -> About Us -> Our Journey -> Engineering Process -> Contact & Consultation) */}
          <div className="lg:col-span-2 space-y-3.5">
            <p className="font-display text-xs font-semibold tracking-wide text-white">Company</p>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              {COMPANY_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={
                      item.type === 'guide'
                        ? getGuidePath(item.target)
                        : `/#${item.target}`
                    }
                    onClick={(e) => {
                      e.preventDefault();
                      if (item.type === 'guide') {
                        onSelectGuide(item.target);
                      } else {
                        onNavigateSection(item.target);
                      }
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Utility Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-neutral-400">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="text-neutral-300">
              © 2022–2026 {COMPANY.name}. All Rights Reserved.
            </p>
            <span className="hidden sm:inline text-neutral-600" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-neutral-400">
              Company No. {COMPANY.companyNumber}
            </span>
            <span className="hidden sm:inline text-neutral-600" aria-hidden="true">
              ·
            </span>
            <span className="font-mono text-neutral-400">
              Official Website: {COMPANY.domain}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-4 text-xs text-neutral-400">
              <a
                href={getPolicyPath('privacy-policy')}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectPolicy('privacy-policy');
                }}
                className="hover:text-white transition-colors"
              >
                Privacy
              </a>
              <a
                href={getPolicyPath('terms-and-conditions')}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectPolicy('terms-and-conditions');
                }}
                className="hover:text-white transition-colors"
              >
                Terms
              </a>
              <a
                href={getPolicyPath('cookie-policy')}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectPolicy('cookie-policy');
                }}
                className="hover:text-white transition-colors"
              >
                Cookies
              </a>
            </div>

            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('top');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#181A20] border border-neutral-800 hover:border-[#E84A1A] font-semibold text-white hover:text-[#E84A1A] transition-colors whitespace-nowrap"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
