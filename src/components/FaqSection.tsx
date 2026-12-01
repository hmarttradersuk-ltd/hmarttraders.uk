import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { COMPANY } from '../data/company';
import { ScrollReveal, SectionScrollZoom, SkewUpReveal } from './ScrollMotion';

interface FaqSectionProps {
  onNavigateSection: (sectionId: string) => void;
}

const FAQ_ITEMS = [
  {
    q: 'Can we start with just a business idea if we do not have a technical team?',
    a: `Yes. ${COMPANY.name} manages the full software lifecycle—from initial planning and functional specification through UI/UX prototyping, full-stack engineering, QA testing, and production deployment.`,
  },
  {
    q: 'Do you build custom software for UK suppliers as well as Shopify and Amazon sellers?',
    a: 'Yes. We specialise in commercial infrastructure for UK-based and local suppliers alongside multi-channel brands, including B2B wholesale ordering portals, Royal Mail / DPD dispatch sync, Shopify OS 2.0 themes, custom plugins, and Amazon SP-API automation.',
  },
  {
    q: 'How is code ownership and security handled for custom projects?',
    a: 'All bespoke source code, repositories, mobile app store listings, and database schemas engineered for your business transfer 100% to your company upon milestone completion, following UK GDPR and OWASP security best practices.',
  },
  {
    q: 'Can you integrate our new mobile app or portal with existing ERPs and accounting tools?',
    a: 'Yes. Our engineering team regularly integrates custom software with Xero, QuickBooks, WooCommerce, Shopify Admin GraphQL, Amazon SP-API, and third-party UK warehouse or courier APIs.',
  },
  {
    q: 'What post-launch support and maintenance do you provide?',
    a: 'Every production launch includes a 30-day post-deployment defect warranty covering fixes against agreed specifications, plus optional ongoing support retainers for feature updates, OS compatibility, and API maintenance.',
  },
] as const;

export function FaqSection({ onNavigateSection }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="py-20 lg:py-24 border-t border-neutral-200 bg-white overflow-x-clip"
    >
      <SectionScrollZoom>
        <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Intro Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#E84A1A]">
              Frequently Asked Questions
            </p>
            <SkewUpReveal>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141518] mt-2"
                style={{ textWrap: 'balance' }}
              >
                Clear answers on scope, engineering &amp; ongoing support
              </h2>
            </SkewUpReveal>
            <p className="text-[15px] text-neutral-600 leading-relaxed mt-4">
              Everything business owners and operations leads typically ask before scoping a
              custom software build, mobile application, or e-commerce system with {COMPANY.name}.
            </p>

            <div className="mt-7">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('contact');
                }}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#141518] hover:bg-[#E84A1A] rounded-full transition-colors whitespace-nowrap"
              >
                <span>Ask an Engineer Directly</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Accordion Column */}
          <ScrollReveal variant="rise" className="lg:col-span-7 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-xl border border-neutral-200 bg-[#FAFAFB] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-white transition-colors"
                  >
                    <span className="font-display text-base font-bold text-[#141518]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#E84A1A] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm text-neutral-600 leading-relaxed border-t border-neutral-100">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </ScrollReveal>
        </div>
      </div>
      </SectionScrollZoom>
    </section>
  );
}
