import React from 'react';
import { ABOUT_COMPANY, COMPANY } from '../data/company';
import {
  ScrollCounter,
  ScrollReveal,
  ScrollScrubText,
  SectionScrollZoom,
  SkewUpReveal,
} from './ScrollMotion';

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-24 border-t border-neutral-200 bg-white overflow-x-clip">
      <SectionScrollZoom>
        <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8">
        {/* Top Editorial Narrative Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-[#E84A1A]">
              {ABOUT_COMPANY.eyebrow}
            </p>
            <SkewUpReveal>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-[#141518] mt-3 leading-[1.1]"
                style={{ textWrap: 'balance' }}
              >
                {ABOUT_COMPANY.headline}
              </h2>
            </SkewUpReveal>
            <div className="mt-8 pt-6 border-t border-neutral-300 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-neutral-600">
              <span className="font-semibold text-[#141518]">{COMPANY.name}</span>
              <span aria-hidden="true">·</span>
              <span>Company No. {COMPANY.companyNumber}</span>
              <span aria-hidden="true">·</span>
              <span>Official Website: {COMPANY.domain}</span>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <ScrollScrubText
              text={ABOUT_COMPANY.lead}
              className="text-lg font-semibold text-[#141518] leading-relaxed"
            />
            <div className="space-y-4 text-[15px] text-neutral-600 leading-relaxed">
              {ABOUT_COMPANY.paragraphs.map((paragraph) => (
                <ScrollScrubText key={paragraph} text={paragraph} />
              ))}
            </div>
          </div>
        </div>

        {/* Why Choose Us & Engineering Principles Bento Grid */}
        <ScrollReveal variant="zoom-out-settle" className="mt-14 space-y-4">
          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-5 rounded-2xl bg-[#141518] text-white p-8 flex flex-col justify-between min-h-[200px]">
              <p className="font-mono text-4xl sm:text-5xl font-bold tabular-nums tracking-tight text-white">
                <ScrollCounter target={100} suffix="%" />
              </p>
              <p className="text-sm text-neutral-300 leading-relaxed mt-6 max-w-xs">
                Custom-written application interfaces and source repositories tailored to your
                specification—no rigid template lock-in.
              </p>
            </div>

            <div className="md:col-span-7 rounded-2xl bg-[#FAFAFB] border border-neutral-200 p-8 flex flex-col justify-between min-h-[200px]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#E84A1A]">Specialised Service Tracks</p>
                  <p className="font-mono text-4xl sm:text-5xl font-bold tabular-nums tracking-tight text-[#141518] mt-2">
                    <ScrollCounter target={6} padZero={2} />
                  </p>
                </div>
                <span className="font-mono text-xs text-neutral-500">Full-Lifecycle Delivery</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-5 border-t border-neutral-200/80">
                {ABOUT_COMPANY.pillars.map((pillar) => (
                  <div key={pillar.index}>
                    <p className="font-display text-xs font-bold text-[#141518]">
                      {pillar.index}. {pillar.title}
                    </p>
                    <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-7 rounded-2xl bg-[#FAFAFB] border border-neutral-200 p-8 flex flex-col justify-between min-h-[180px]">
              <p className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141518]">
                Direct Technical Ownership
              </p>
              <p className="text-sm text-neutral-600 leading-relaxed mt-6 max-w-md">
                Clear milestone agreements, transparent UK-based communication via{' '}
                {COMPANY.contactEmail}, and structured code handover on completion.
              </p>
            </div>

            <div className="md:col-span-5 rounded-2xl bg-[#141518] text-white p-8 flex flex-col justify-between min-h-[180px]">
              <p className="font-mono text-4xl sm:text-5xl font-bold tabular-nums tracking-tight text-[#E84A1A]">
                0.0 CLS
              </p>
              <p className="text-sm text-neutral-300 leading-relaxed mt-6 max-w-xs">
                Performance-first web and mobile interfaces engineered for crisp responsiveness,
                accessibility, and Core Web Vitals stability.
              </p>
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-5 rounded-2xl bg-[#E84A1A] text-white p-8 flex flex-col justify-between min-h-[170px]">
              <p className="font-mono text-4xl sm:text-5xl font-bold tabular-nums tracking-tight text-white">
                <ScrollCounter target={30} suffix=" Days" />
              </p>
              <p className="text-sm text-white/90 leading-relaxed mt-6 max-w-xs">
                Post-deployment defect support included across commissioned mobile apps, plugins,
                and web software releases.
              </p>
            </div>

            <div className="md:col-span-7 rounded-2xl bg-[#FAFAFB] border border-neutral-200 p-8 flex flex-col justify-between min-h-[170px]">
              <p className="font-mono text-4xl sm:text-5xl font-bold tabular-nums tracking-tight text-[#141518]">
                <ScrollCounter target={100} suffix="% IP" />
              </p>
              <p className="text-sm text-neutral-600 leading-relaxed mt-6 max-w-md">
                Ownership of bespoke application repositories, store listings, and project assets
                transfers cleanly per signed agreement.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
      </SectionScrollZoom>
    </section>
  );
}
