import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { COMPANY } from '../data/company';
import { ScrollReveal, SectionScrollZoom, SkewUpReveal } from './ScrollMotion';

interface TimelineSectionProps {
  onNavigateSection: (sectionId: string) => void;
}

interface EvolutionStage {
  id: string;
  phase: string;
  milestoneLabel: string;
  title: string;
  summary: string;
  deliverables: string[];
}

const EVOLUTION_STAGES: EvolutionStage[] = [
  {
    id: 'foundations',
    phase: 'Stage 01',
    milestoneLabel: 'Digital Foundations',
    title: 'Web Engineering & Brand Architecture',
    summary:
      'Establishing disciplined TypeScript interfaces, accessible responsive storefronts, and modular front-end foundations built for long-term maintainability.',
    deliverables: ['TypeScript & React systems', 'Accessible UI architecture'],
  },
  {
    id: 'mobile',
    phase: 'Stage 02',
    milestoneLabel: 'Mobile Capabilities',
    title: 'Native & Cross-Platform Applications',
    summary:
      'Expanding into iOS and Android software delivery with responsive user journeys, offline-capable workflows, and tactile studio-grade mobile utilities.',
    deliverables: ['iOS & Android product builds', 'Offline-first mobile telemetry'],
  },
  {
    id: 'commerce',
    phase: 'Stage 03',
    milestoneLabel: 'Commerce & Integrations',
    title: 'Shopify, Plugins & B2B Supplier Systems',
    summary:
      'Engineering tailored Shopify OS 2.0 storefronts, custom WordPress/WooCommerce plugins, and supplier portals connected to UK courier and ERP workflows.',
    deliverables: ['Shopify themes & private APIs', 'B2B supplier & courier portals'],
  },
  {
    id: 'products',
    phase: 'Stage 04',
    milestoneLabel: 'Unified Studio Delivery',
    title: 'Digital Products & Software Engineering',
    summary:
      'Delivering unified mobile applications, marketplace automation software, and tailored digital services backed by milestone accountability.',
    deliverables: ['Amazon SP-API automation', 'Full-lifecycle UK support'],
  },
];

export function TimelineSection({ onNavigateSection }: TimelineSectionProps) {
  const [activeId, setActiveId] = useState<string>(EVOLUTION_STAGES[3].id);

  return (
    <section
      id="journey"
      className="py-20 lg:py-24 border-t border-neutral-800 bg-[#141518] text-white overflow-x-clip"
      aria-labelledby="journey-heading"
    >
      <SectionScrollZoom>
        <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-neutral-800">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#E84A1A]">
              Experience &amp; Engineering Progression · {COMPANY.name}
            </p>
            <SkewUpReveal>
              <h2
                id="journey-heading"
                className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-3 leading-[1.1]"
                style={{ textWrap: 'balance' }}
              >
                Our Journey in Digital Innovation
              </h2>
            </SkewUpReveal>
            <p className="text-[15px] text-neutral-300 leading-relaxed mt-3 max-w-2xl">
              From foundational web interfaces to dedicated iOS and Android mobile applications,
              custom business software, and integrated commerce systems—our engineering practice has
              matured across four core capability stages.
            </p>
          </div>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('contact');
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#E84A1A] hover:bg-[#D03E12] rounded-full transition-colors whitespace-nowrap self-start lg:self-auto"
          >
            <span>Discuss Your Roadmap</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Preserved Horizontal Desktop Timeline / Mobile Vertical Rail on Alternating Black Background */}
        <ScrollReveal variant="rise" className="mt-12">
          <div className="relative">
            {/* Desktop connecting horizontal track */}
            <div
              className="hidden lg:block absolute top-[22px] left-6 right-6 h-[2px] bg-neutral-800"
              aria-hidden="true"
            />
            {/* Mobile vertical rail */}
            <div
              className="lg:hidden absolute top-4 bottom-4 left-[19px] w-[2px] bg-neutral-800"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-5 relative">
              {EVOLUTION_STAGES.map((stage, index) => {
                const isSelected = activeId === stage.id;
                return (
                  <div key={stage.id} className="relative pl-12 lg:pl-0 flex flex-col">
                    {/* Node Marker */}
                    <div className="absolute left-0 top-1 lg:static lg:mb-5 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveId(stage.id)}
                        aria-pressed={isSelected}
                        className={`relative z-10 w-10 h-10 rounded-full border-2 font-mono text-xs font-bold flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E84A1A] ${
                          isSelected
                            ? 'bg-[#E84A1A] border-[#E84A1A] text-white'
                            : 'bg-[#1B1D22] border-neutral-700 text-neutral-300 hover:border-white hover:text-white'
                        }`}
                      >
                        0{index + 1}
                      </button>
                      <span className="hidden lg:inline font-mono text-[11px] font-semibold text-neutral-400">
                        {stage.milestoneLabel}
                      </span>
                    </div>

                    {/* Timeline Stage Card */}
                    <button
                      type="button"
                      onClick={() => setActiveId(stage.id)}
                      className={`text-left flex-1 p-6 rounded-2xl border transition-colors duration-150 flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E84A1A] ${
                        isSelected
                          ? 'bg-[#22252D] text-white border-[#E84A1A]'
                          : 'bg-[#1B1D22] text-white border-neutral-800 hover:border-neutral-600'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-semibold text-[#E84A1A]">
                            {stage.phase}
                          </span>
                          <span className="lg:hidden font-mono text-[11px] text-neutral-400">
                            {stage.milestoneLabel}
                          </span>
                        </div>

                        <h3 className="font-display text-lg font-bold tracking-tight mt-2.5 leading-snug text-white">
                          {stage.title}
                        </h3>

                        <p className="text-xs leading-relaxed mt-3 text-neutral-300">
                          {stage.summary}
                        </p>
                      </div>

                      <ul className="mt-5 pt-4 border-t border-neutral-800 space-y-1.5 text-xs text-neutral-200">
                        {stage.deliverables.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <Check
                              className="w-3.5 h-3.5 shrink-0 text-[#E84A1A]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
      </SectionScrollZoom>
    </section>
  );
}

export default TimelineSection;
