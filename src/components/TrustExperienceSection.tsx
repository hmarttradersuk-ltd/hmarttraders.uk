import React from 'react';
import { CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { SectionScrollZoom } from './ScrollMotion';

const TRUST_PILLARS = [
  {
    icon: Clock,
    title: 'Established Since 2022',
    detail: 'Consistent focus on dependable delivery',
  },
  {
    icon: CheckCircle2,
    title: 'Quality Products & Solutions',
    detail: 'Digital services built for real utility',
  },
  {
    icon: ShieldCheck,
    title: 'Customer-First Value',
    detail: 'Committed to clarity and lasting trust',
  },
] as const;

export function TrustExperienceSection() {
  return (
    <section
      aria-labelledby="trust-experience-heading"
      className="py-10 lg:py-12 bg-[#FAFAFB] text-[#141518] border-t border-neutral-200 overflow-x-clip"
    >
      <SectionScrollZoom>
        <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Compact Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#E84A1A]">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Experience &amp; Commitment</span>
            </div>

            <h2
              id="trust-experience-heading"
              className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#141518] mt-2"
              style={{ textWrap: 'balance' }}
            >
              Serving Customers Since 2022
            </h2>

            <p className="text-sm sm:text-[15px] text-neutral-600 leading-relaxed mt-2.5 max-w-2xl">
              H Mart Traders has been serving customers since 2022, delivering quality products and
              reliable digital solutions with a commitment to customer satisfaction. We focus on
              providing dependable services, quality experiences, and value our customers can
              trust.
            </p>
          </div>

          {/* Right Subtle Trust Highlights */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
            {TRUST_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex items-start gap-3 px-4 py-3 rounded-xl bg-white border border-neutral-200/90"
                >
                  <span className="w-8 h-8 rounded-lg bg-[#E84A1A]/10 text-[#E84A1A] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-[#141518]">
                      {pillar.title}
                    </p>
                    <p className="text-xs text-neutral-600 mt-0.5 leading-snug">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        </div>
      </SectionScrollZoom>
    </section>
  );
}

export default TrustExperienceSection;
