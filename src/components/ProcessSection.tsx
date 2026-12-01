import React, { useState } from 'react';
import { ArrowRight, Code2, Compass, Layers, Rocket, ShieldCheck } from 'lucide-react';
import { ScrollReveal, SkewUpReveal } from './ScrollMotion';

interface ProcessSectionProps {
  onNavigateSection: (sectionId: string) => void;
}

const PROCESS_PHASES = [
  {
    step: '01',
    title: 'Planning & Discovery',
    icon: Compass,
    duration: 'Week 1',
    summary:
      'We audit your operational workflows, supplier feeds, and commercial goals to produce a clear functional specification and technical architecture roadmap.',
    outputs: [
      'Requirements & business logic blueprint',
      'API, ERP & marketplace integration map',
      'Milestone schedule & fixed delivery scope',
    ],
  },
  {
    step: '02',
    title: 'Prototype & UI/UX Design',
    icon: Layers,
    duration: 'Weeks 2–3',
    summary:
      'Interactive wireframes and high-contrast visual interfaces mapped around your buyers, warehouse teams, and mobile users before engineering begins.',
    outputs: [
      'Interactive Figma & component prototypes',
      'Mobile-first checkout & ordering flows',
      'Accessibility & responsive layout sign-off',
    ],
  },
  {
    step: '03',
    title: 'MVP & Full-Stack Build',
    icon: Code2,
    duration: 'Weeks 4–7',
    summary:
      'Agile sprint execution delivering clean TypeScript, native iOS/Android, Shopify Liquid, or SP-API microservices with staging previews every week.',
    outputs: [
      'Modular frontend, backend & database code',
      'Automated courier, VAT & inventory webhooks',
      'Weekly staging builds for stakeholder review',
    ],
  },
  {
    step: '04',
    title: 'QA Audit & Production Launch',
    icon: Rocket,
    duration: 'Week 8+',
    summary:
      'End-to-end security hardening, load testing, App Store / Play Store release management, and a 30-day post-launch defect warranty.',
    outputs: [
      'Security, GDPR & load verification checks',
      'Zero-downtime production deployment',
      '30-day post-launch support & SLA handover',
    ],
  },
] as const;

const ENGINEERING_STANDARDS = [
  {
    label: 'Startups & MVPs',
    detail: 'Rapid 4–8 week validation builds with clean architecture ready to scale.',
  },
  {
    label: 'Growing UK & Local SMEs',
    detail: 'Replacing manual spreadsheets with automated Shopify, mobile & supplier tools.',
  },
  {
    label: 'Multi-Channel Suppliers',
    detail: 'High-throughput Amazon SP-API, B2B ordering portals & warehouse inventory sync.',
  },
] as const;

export function ProcessSection({ onNavigateSection }: ProcessSectionProps) {
  const [selectedStep, setSelectedStep] = useState<string>('01');
  const activePhase =
    PROCESS_PHASES.find((phase) => phase.step === selectedStep) ?? PROCESS_PHASES[0];

  return (
    <section
      id="process"
      className="py-20 lg:py-24 border-t border-neutral-800 bg-[#141518] text-white"
    >
      <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#E84A1A]">
              Development Process
            </p>
            <SkewUpReveal>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mt-2"
                style={{ textWrap: 'balance' }}
              >
                A disciplined four-stage engineering lifecycle from concept to launch
              </h2>
            </SkewUpReveal>
            <p className="text-[15px] text-neutral-300 leading-relaxed mt-3">
              Every project follows a structured planning, prototyping, sprint engineering, and QA
              process so timelines, code quality, and deliverables stay transparent from day one.
            </p>
          </div>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('contact');
            }}
            className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#E84A1A] hover:bg-[#D03E12] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <span>Start Discovery Phase</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* 4 Interactive Phase Cards */}
        <ScrollReveal variant="rise" className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROCESS_PHASES.map((phase) => {
            const Icon = phase.icon;
            const isActive = phase.step === selectedStep;
            return (
              <button
                key={phase.step}
                type="button"
                onClick={() => setSelectedStep(phase.step)}
                aria-pressed={isActive}
                className={`text-left p-6 rounded-xl border transition-colors duration-150 flex flex-col justify-between ${
                  isActive
                    ? 'bg-[#1B1D22] border-[#E84A1A]'
                    : 'bg-[#1B1D22]/60 border-neutral-800 hover:border-neutral-600'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#E84A1A]">
                      Phase {phase.step}
                    </span>
                    <span className="font-mono text-[11px] text-neutral-400">
                      {phase.duration}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-[#E84A1A] shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-base font-bold text-white">
                      {phase.title}
                    </h3>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed mt-2.5">
                    {phase.summary}
                  </p>
                </div>

                <p className="mt-5 pt-4 border-t border-neutral-800 font-mono text-[11px] text-neutral-300">
                  {isActive ? 'Inspecting deliverables below' : 'Select phase deliverables'}
                </p>
              </button>
            );
          })}
        </ScrollReveal>

        {/* Selected Phase Deliverables & Engagement Tiers */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 rounded-xl bg-[#1B1D22] border border-neutral-800 p-6 lg:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-neutral-800">
                <span className="font-mono text-xs text-[#E84A1A] font-semibold">
                  Phase {activePhase.step} · {activePhase.title}
                </span>
                <span className="font-mono text-xs text-neutral-400">
                  {activePhase.duration}
                </span>
              </div>

              <p className="text-sm text-neutral-200 leading-relaxed mt-4">
                {activePhase.summary}
              </p>

              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-neutral-800">
                {activePhase.outputs.map((output) => (
                  <li
                    key={output}
                    className="p-3.5 rounded-lg bg-[#141518] border border-neutral-800 text-xs text-neutral-200 flex items-start gap-2"
                  >
                    <ShieldCheck
                      className="w-4 h-4 text-[#E84A1A] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{output}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl bg-[#1B1D22] border border-neutral-800 p-6 lg:p-8 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs text-[#E84A1A] font-semibold">
                Built for Every Business Stage
              </p>
              <div className="mt-4 divide-y divide-neutral-800">
                {ENGINEERING_STANDARDS.map((item) => (
                  <div key={item.label} className="py-3 first:pt-0 last:pb-0">
                    <p className="font-display text-sm font-bold text-white">{item.label}</p>
                    <p className="text-xs text-neutral-400 mt-1 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400">
              <span>Dedicated UK &amp; Remote Engineering</span>
              <span className="font-mono text-white">100% IP Ownership</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProcessSection;
